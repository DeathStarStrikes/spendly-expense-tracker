import { useState, useEffect } from 'react'
import { Plus, Pencil, Trash2, Search, SlidersHorizontal } from 'lucide-react'
import { useExpenseStore } from '../store/useExpenseStore'
import type { Category, Expense } from '../types'
import { CATEGORY_LABELS, CATEGORY_COLORS } from '../types'
import { autoCategorize } from '../lib/categorizer'
import Modal from '../components/ui/Modal'


function fmt(n: number) { return n.toLocaleString('en-US', { style: 'currency', currency: 'USD' }) }

const ALL_CATEGORIES = Object.keys(CATEGORY_LABELS) as Category[]

interface FormState {
  date: string
  amount: string
  merchant: string
  description: string
  category: Category
  tags: string
  isRecurring: boolean
}

const defaultForm = (): FormState => ({
  date: new Date().toISOString().split('T')[0],
  amount: '',
  merchant: '',
  description: '',
  category: 'other',
  tags: '',
  isRecurring: false,
})

function ExpenseForm({
  initial, onSave, onCancel,
}: {
  initial?: Expense; onSave: (e: Omit<Expense, 'id'> & { id?: string }) => void; onCancel: () => void
}) {
  const [form, setForm] = useState<FormState>(
    initial
      ? { ...initial, amount: String(initial.amount), tags: initial.tags.join(', ') }
      : defaultForm()
  )

  useEffect(() => {
    if (form.description.length > 2) {
      const cat = autoCategorize(form.description)
      setForm((f) => ({ ...f, category: cat }))
    }
  }, [form.description])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave({
      ...(initial ? { id: initial.id } : {}),
      date: form.date,
      amount: parseFloat(form.amount) || 0,
      merchant: form.merchant,
      description: form.description,
      category: form.category,
      tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
      isRecurring: form.isRecurring,
    })
  }

  const field = (label: string, children: React.ReactNode) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      {children}
    </div>
  )

  const inputClass = 'w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500'

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-4">
      <div className="grid grid-cols-2 gap-4">
        {field('Date', <input type="date" value={form.date} onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))} className={inputClass} required />)}
        {field('Amount ($)', <input type="number" step="0.01" min="0" value={form.amount} onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))} className={inputClass} placeholder="0.00" required />)}
      </div>
      {field('Merchant', <input type="text" value={form.merchant} onChange={(e) => setForm((f) => ({ ...f, merchant: e.target.value }))} className={inputClass} placeholder="e.g. Whole Foods" required />)}
      {field('Description', <input type="text" value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} className={inputClass} placeholder="e.g. Weekly grocery run" />)}
      {field('Category',
        <select value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value as Category }))} className={inputClass}>
          {ALL_CATEGORIES.map((c) => <option key={c} value={c}>{CATEGORY_LABELS[c]}</option>)}
        </select>
      )}
      {field('Tags (comma-separated)', <input type="text" value={form.tags} onChange={(e) => setForm((f) => ({ ...f, tags: e.target.value }))} className={inputClass} placeholder="e.g. food, weekly" />)}
      <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
        <input type="checkbox" checked={form.isRecurring} onChange={(e) => setForm((f) => ({ ...f, isRecurring: e.target.checked }))} className="rounded" />
        Mark as recurring
      </label>
      <div className="flex justify-end gap-2 pt-2">
        <button type="button" onClick={onCancel} className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">Cancel</button>
        <button type="submit" className="px-4 py-2 text-sm bg-brand-500 text-white rounded-lg hover:bg-brand-600 font-medium">Save</button>
      </div>
    </form>
  )
}

export default function Transactions() {
  const { expenses, addExpense, updateExpense, deleteExpense } = useExpenseStore()
  const [search, setSearch] = useState('')
  const [filterCat, setFilterCat] = useState<Category | 'all'>('all')
  const [sortBy, setSortBy] = useState<'date' | 'amount'>('date')
  const [modal, setModal] = useState<'add' | 'edit' | null>(null)
  const [editing, setEditing] = useState<Expense | null>(null)
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)

  const filtered = expenses
    .filter((e) => {
      const q = search.toLowerCase()
      return (
        (filterCat === 'all' || e.category === filterCat) &&
        (e.merchant.toLowerCase().includes(q) || e.description.toLowerCase().includes(q) || e.tags.some((t) => t.toLowerCase().includes(q)))
      )
    })
    .sort((a, b) => {
      if (sortBy === 'date') return b.date.localeCompare(a.date)
      return b.amount - a.amount
    })

  const handleSave = (data: Omit<Expense, 'id'> & { id?: string }) => {
    if (data.id) {
      updateExpense({ ...data, id: data.id } as Expense)
    } else {
      addExpense({ ...data, id: Date.now().toString() } as Expense)
    }
    setModal(null)
    setEditing(null)
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search transactions..."
            className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <SlidersHorizontal size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <select
              value={filterCat}
              onChange={(e) => setFilterCat(e.target.value as Category | 'all')}
              className="pl-8 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
            >
              <option value="all">All categories</option>
              {ALL_CATEGORIES.map((c) => <option key={c} value={c}>{CATEGORY_LABELS[c]}</option>)}
            </select>
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'date' | 'amount')}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
          >
            <option value="date">Sort: Date</option>
            <option value="amount">Sort: Amount</option>
          </select>
          <button
            onClick={() => setModal('add')}
            className="flex items-center gap-1.5 px-4 py-2 bg-brand-500 text-white rounded-lg text-sm font-medium hover:bg-brand-600 shrink-0"
          >
            <Plus size={16} /> Add
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                <th className="text-left px-4 py-3 font-medium text-gray-500 text-xs uppercase tracking-wide">Date</th>
                <th className="text-left px-4 py-3 font-medium text-gray-500 text-xs uppercase tracking-wide">Merchant</th>
                <th className="text-left px-4 py-3 font-medium text-gray-500 text-xs uppercase tracking-wide hidden md:table-cell">Description</th>
                <th className="text-left px-4 py-3 font-medium text-gray-500 text-xs uppercase tracking-wide">Category</th>
                <th className="text-left px-4 py-3 font-medium text-gray-500 text-xs uppercase tracking-wide hidden lg:table-cell">Tags</th>
                <th className="text-right px-4 py-3 font-medium text-gray-500 text-xs uppercase tracking-wide">Amount</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.length === 0 && (
                <tr><td colSpan={7} className="text-center py-10 text-gray-400">No transactions found</td></tr>
              )}
              {filtered.map((e) => (
                <tr key={e.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-gray-500">{e.date}</td>
                  <td className="px-4 py-3 font-medium text-gray-900">{e.merchant}</td>
                  <td className="px-4 py-3 text-gray-500 hidden md:table-cell max-w-[200px] truncate">{e.description}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium"
                      style={{ backgroundColor: CATEGORY_COLORS[e.category] + '20', color: CATEGORY_COLORS[e.category] }}>
                      {CATEGORY_LABELS[e.category]}
                    </span>
                  </td>
                  <td className="px-4 py-3 hidden lg:table-cell">
                    <div className="flex flex-wrap gap-1">
                      {e.tags.slice(0, 2).map((t) => (
                        <span key={t} className="px-1.5 py-0.5 bg-gray-100 text-gray-500 rounded text-xs">{t}</span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right font-semibold text-gray-900">{fmt(e.amount)}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1 justify-end">
                      <button onClick={() => { setEditing(e); setModal('edit') }} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400">
                        <Pencil size={14} />
                      </button>
                      <button onClick={() => setConfirmDelete(e.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-gray-50 flex justify-between items-center text-xs text-gray-400">
          <span>{filtered.length} transaction{filtered.length !== 1 ? 's' : ''}</span>
          <span className="font-medium text-gray-600">{fmt(filtered.reduce((s, e) => s + e.amount, 0))}</span>
        </div>
      </div>

      <Modal open={modal === 'add'} onClose={() => setModal(null)} title="Add Transaction">
        <ExpenseForm onSave={handleSave} onCancel={() => setModal(null)} />
      </Modal>
      <Modal open={modal === 'edit'} onClose={() => { setModal(null); setEditing(null) }} title="Edit Transaction">
        {editing && <ExpenseForm initial={editing} onSave={handleSave} onCancel={() => { setModal(null); setEditing(null) }} />}
      </Modal>
      <Modal open={!!confirmDelete} onClose={() => setConfirmDelete(null)} title="Delete Transaction">
        <div className="p-6 space-y-4">
          <p className="text-sm text-gray-600">Are you sure you want to delete this transaction?</p>
          <div className="flex justify-end gap-2">
            <button onClick={() => setConfirmDelete(null)} className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">Cancel</button>
            <button
              onClick={() => { deleteExpense(confirmDelete!); setConfirmDelete(null) }}
              className="px-4 py-2 text-sm bg-red-500 text-white rounded-lg hover:bg-red-600 font-medium"
            >
              Delete
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
