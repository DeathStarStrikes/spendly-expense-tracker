import { useState } from 'react'
import { Plus, Pencil, Check, X } from 'lucide-react'
import { useExpenseStore } from '../store/useExpenseStore'
import { CATEGORY_LABELS, ESSENTIALS_CATEGORIES, LIFESTYLE_CATEGORIES, type Category } from '../types'
import { getMonthExpenses, getCategorySpent } from '../lib/analytics'
import { Card, CardHeader, CardBody } from '../components/ui/Card'
import ProgressBar from '../components/ui/ProgressBar'
import Badge from '../components/ui/Badge'

function fmt(n: number) { return n.toLocaleString('en-US', { style: 'currency', currency: 'USD' }) }

function CategoryRow({
  category, limit, spent, onSave,
}: {
  category: Category; limit: number; spent: number; onSave: (val: number) => void
}) {
  const [editing, setEditing] = useState(false)
  const [val, setVal] = useState(String(limit))
  const pct = limit > 0 ? (spent / limit) * 100 : 0
  const over = spent > limit
  const warn = pct >= 80 && !over

  return (
    <div className="flex items-center gap-3 py-2.5">
      <div className="w-36 shrink-0">
        <span className="text-sm text-gray-700">{CATEGORY_LABELS[category]}</span>
      </div>
      <div className="flex-1">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs text-gray-500">{fmt(spent)} / {fmt(limit)}</span>
          {over && <Badge variant="danger">Over budget</Badge>}
          {warn && <Badge variant="warning">Near limit</Badge>}
        </div>
        <ProgressBar value={spent} max={limit} />
      </div>
      <div className="w-32 shrink-0 flex items-center gap-1">
        {editing ? (
          <>
            <input
              type="number"
              value={val}
              onChange={(e) => setVal(e.target.value)}
              className="w-20 border border-gray-300 rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
              autoFocus
            />
            <button onClick={() => { onSave(Number(val)); setEditing(false) }} className="p-1 text-green-600 hover:bg-green-50 rounded">
              <Check size={14} />
            </button>
            <button onClick={() => setEditing(false)} className="p-1 text-gray-400 hover:bg-gray-100 rounded">
              <X size={14} />
            </button>
          </>
        ) : (
          <button onClick={() => setEditing(true)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 ml-auto">
            <Pencil size={14} />
          </button>
        )}
      </div>
    </div>
  )
}

function SectionCard({
  title, categories, budgetId, type, expenses,
}: {
  title: string; categories: Category[]; budgetId: string; type: 'essentials' | 'lifestyle'; expenses: ReturnType<typeof getMonthExpenses>
}) {
  const { budgets, updateCategoryLimit } = useExpenseStore()
  const budget = budgets.find((b) => b.id === budgetId)
  const limits = budget ? budget[type] : []

  const total = categories.reduce((s, c) => s + (limits.find((l) => l.category === c)?.limit ?? 0), 0)
  const spent = categories.reduce((s, c) => s + getCategorySpent(expenses, c), 0)

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-900">{title}</h3>
          <div className="text-right">
            <p className="text-sm font-semibold text-gray-900">{fmt(spent)} <span className="font-normal text-gray-400">/ {fmt(total)}</span></p>
            <p className="text-xs text-gray-400">Total budget</p>
          </div>
        </div>
      </CardHeader>
      <CardBody className="divide-y divide-gray-50">
        {categories.map((cat) => {
          const limitObj = limits.find((l) => l.category === cat)
          return (
            <CategoryRow
              key={cat}
              category={cat}
              limit={limitObj?.limit ?? 0}
              spent={getCategorySpent(expenses, cat)}
              onSave={(v) => updateCategoryLimit(budgetId, type, { category: cat, limit: v })}
            />
          )
        })}
      </CardBody>
    </Card>
  )
}

export default function Budgets() {
  const { budgets, expenses, currentMonth, addBudget } = useExpenseStore()
  const budget = budgets.find((b) => b.month === currentMonth)
  const monthExpenses = getMonthExpenses(expenses, currentMonth)

  const createBudget = () => {
    addBudget({
      id: Date.now().toString(),
      month: currentMonth,
      essentials: ESSENTIALS_CATEGORIES.map((c) => ({ category: c, limit: 0 })),
      lifestyle: LIFESTYLE_CATEGORIES.map((c) => ({ category: c, limit: 0 })),
    })
  }

  if (!budget) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <p className="text-gray-500">No budget set for {currentMonth}</p>
        <button
          onClick={createBudget}
          className="flex items-center gap-2 px-4 py-2 bg-brand-500 text-white rounded-lg hover:bg-brand-600 text-sm font-medium"
        >
          <Plus size={16} /> Create Budget
        </button>
      </div>
    )
  }

  const allLimits = [...budget.essentials, ...budget.lifestyle]
  const totalBudget = allLimits.reduce((s, l) => s + l.limit, 0)
  const totalSpent = monthExpenses.reduce((s, e) => s + e.amount, 0)
  const remaining = totalBudget - totalSpent

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardBody>
            <p className="text-xs text-gray-500 mb-1">Total Budget</p>
            <p className="text-2xl font-bold text-gray-900">{fmt(totalBudget)}</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody>
            <p className="text-xs text-gray-500 mb-1">Total Spent</p>
            <p className="text-2xl font-bold text-gray-900">{fmt(totalSpent)}</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody>
            <p className="text-xs text-gray-500 mb-1">Remaining</p>
            <p className={`text-2xl font-bold ${remaining < 0 ? 'text-red-600' : 'text-green-600'}`}>{fmt(remaining)}</p>
          </CardBody>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <SectionCard
          title="Essentials / Must-Haves"
          categories={ESSENTIALS_CATEGORIES}
          budgetId={budget.id}
          type="essentials"
          expenses={monthExpenses}
        />
        <SectionCard
          title="Lifestyle / Desired"
          categories={LIFESTYLE_CATEGORIES}
          budgetId={budget.id}
          type="lifestyle"
          expenses={monthExpenses}
        />
      </div>
    </div>
  )
}
