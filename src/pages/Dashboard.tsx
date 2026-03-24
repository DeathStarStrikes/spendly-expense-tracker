import { TrendingUp, Wallet, AlertTriangle, RefreshCw, ArrowRight } from 'lucide-react'
import { useExpenseStore } from '../store/useExpenseStore'
import { getMonthExpenses, totalSpend, spendByCategory, essentialsVsLifestyle, getBudgetProgress, getMonthlyTrend } from '../lib/analytics'
import { CATEGORY_LABELS, CATEGORY_COLORS, type Category } from '../types'
import { Card, CardHeader, CardBody } from '../components/ui/Card'
import ProgressBar from '../components/ui/ProgressBar'
import Badge from '../components/ui/Badge'
import SpendByCategoryChart from '../components/charts/SpendByCategoryChart'
import MonthlyTrendChart from '../components/charts/MonthlyTrendChart'
import EssentialsVsWantsChart from '../components/charts/EssentialsVsWantsChart'

function fmt(n: number) { return n.toLocaleString('en-US', { style: 'currency', currency: 'USD' }) }

function StatCard({ title, value, sub, icon, accent }: { title: string; value: string; sub?: string; icon: React.ReactNode; accent: string }) {
  return (
    <Card>
      <CardBody className="flex items-start gap-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${accent}`}>
          {icon}
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-0.5">{title}</p>
          <p className="text-xl font-bold text-gray-900">{value}</p>
          {sub && <p className="text-xs text-gray-400 mt-0.5">{sub}</p>}
        </div>
      </CardBody>
    </Card>
  )
}

export default function Dashboard() {
  const { expenses, budgets, recurring, currentMonth } = useExpenseStore()
  const monthExp = getMonthExpenses(expenses, currentMonth)
  const total = totalSpend(monthExp)
  const byCategory = spendByCategory(monthExp)
  const { essentials, lifestyle } = essentialsVsLifestyle(monthExp)
  const trendData = getMonthlyTrend(expenses, 6)
  const budget = budgets.find((b) => b.month === currentMonth)
  const progress = budget ? getBudgetProgress(budget, monthExp) : []
  const overBudgetCount = progress.filter((p) => p.over).length
  const recurringTotal = recurring.filter((r) => r.active).reduce((s, r) => s + r.amount, 0)
  const recent = [...monthExp].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5)

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Spent"
          value={fmt(total)}
          sub={currentMonth}
          icon={<TrendingUp size={18} className="text-brand-600" />}
          accent="bg-brand-50"
        />
        <StatCard
          title="Essentials"
          value={fmt(essentials)}
          sub={`${total > 0 ? Math.round((essentials / total) * 100) : 0}% of spend`}
          icon={<Wallet size={18} className="text-green-600" />}
          accent="bg-green-50"
        />
        <StatCard
          title="Lifestyle"
          value={fmt(lifestyle)}
          sub={`${total > 0 ? Math.round((lifestyle / total) * 100) : 0}% of spend`}
          icon={<TrendingUp size={18} className="text-orange-500" />}
          accent="bg-orange-50"
        />
        <StatCard
          title="Monthly Recurring"
          value={fmt(recurringTotal)}
          sub={`${recurring.filter((r) => r.active).length} active subscriptions`}
          icon={<RefreshCw size={18} className="text-purple-600" />}
          accent="bg-purple-50"
        />
      </div>

      {overBudgetCount > 0 && (
        <div className="flex items-center gap-2.5 px-4 py-3 bg-red-50 border border-red-200 rounded-xl">
          <AlertTriangle size={16} className="text-red-500 shrink-0" />
          <p className="text-sm text-red-700 font-medium">
            {overBudgetCount} categor{overBudgetCount > 1 ? 'ies are' : 'y is'} over budget this month.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <h3 className="font-semibold text-gray-900">Monthly Trend</h3>
          </CardHeader>
          <CardBody>
            <MonthlyTrendChart data={trendData} />
          </CardBody>
        </Card>
        <Card>
          <CardHeader>
            <h3 className="font-semibold text-gray-900">Spend by Category</h3>
          </CardHeader>
          <CardBody>
            <SpendByCategoryChart data={byCategory} />
          </CardBody>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <h3 className="font-semibold text-gray-900">Essentials vs Lifestyle</h3>
          </CardHeader>
          <CardBody>
            <EssentialsVsWantsChart essentials={essentials} lifestyle={lifestyle} />
          </CardBody>
        </Card>

        <Card>
          <CardHeader className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">Budget Health</h3>
            {overBudgetCount > 0 && <Badge variant="danger">{overBudgetCount} over</Badge>}
          </CardHeader>
          <CardBody className="space-y-3">
            {progress.slice(0, 6).map((p) => (
              <div key={p.category}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-gray-600 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: CATEGORY_COLORS[p.category as Category] }} />
                    {CATEGORY_LABELS[p.category as Category]}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs text-gray-500">{fmt(p.spent)}</span>
                    {p.over && <Badge variant="danger">Over</Badge>}
                    {p.warning && <Badge variant="warning">Near</Badge>}
                  </div>
                </div>
                <ProgressBar value={p.spent} max={p.limit} />
              </div>
            ))}
          </CardBody>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-900">Recent Transactions</h3>
          <ArrowRight size={16} className="text-gray-400" />
        </CardHeader>
        <div className="divide-y divide-gray-50">
          {recent.map((e) => (
            <div key={e.id} className="flex items-center gap-3 px-5 py-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold"
                style={{ backgroundColor: CATEGORY_COLORS[e.category] + '20', color: CATEGORY_COLORS[e.category] }}
              >
                {e.merchant.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{e.merchant}</p>
                <p className="text-xs text-gray-400 truncate">{e.description}</p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-sm font-semibold text-gray-900">{fmt(e.amount)}</p>
                <p className="text-xs text-gray-400">{e.date}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
