import { Download, FileText } from 'lucide-react'
import { useExpenseStore } from '../store/useExpenseStore'
import { getMonthlyTrend, spendByCategory, essentialsVsLifestyle, getMonthExpenses } from '../lib/analytics'
import { CATEGORY_LABELS, CATEGORY_COLORS, type Category } from '../types'
import { exportCSV, exportPDF } from '../lib/exporter'
import { Card, CardHeader, CardBody } from '../components/ui/Card'
import MonthlyTrendChart from '../components/charts/MonthlyTrendChart'
import SpendByCategoryChart from '../components/charts/SpendByCategoryChart'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LineChart, Line } from 'recharts'

function fmt(n: number) { return n.toLocaleString('en-US', { style: 'currency', currency: 'USD' }) }

export default function Analytics() {
  const { expenses, currentMonth } = useExpenseStore()
  const trend12 = getMonthlyTrend(expenses, 12)
  const monthExp = getMonthExpenses(expenses, currentMonth)
  const byCategory = spendByCategory(monthExp)
  const { essentials, lifestyle } = essentialsVsLifestyle(monthExp)

  const categoryBarData = Object.entries(byCategory)
    .filter(([, v]) => v > 0)
    .map(([key, value]) => ({
      name: CATEGORY_LABELS[key as Category],
      value,
      fill: CATEGORY_COLORS[key as Category],
    }))
    .sort((a, b) => b.value - a.value)

  const cashFlowData = trend12.map((d) => ({
    month: d.month,
    income: 5000,
    expenses: d.total,
    net: 5000 - d.total,
  }))

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h2 className="text-lg font-semibold text-gray-900">Analytics Overview — {currentMonth}</h2>
        <div className="flex gap-2">
          <button
            onClick={() => exportCSV(expenses)}
            className="flex items-center gap-1.5 px-3 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 text-gray-700"
          >
            <Download size={14} /> Export CSV
          </button>
          <button
            onClick={() => exportPDF(monthExp, currentMonth)}
            className="flex items-center gap-1.5 px-3 py-2 bg-brand-500 text-white rounded-lg text-sm hover:bg-brand-600 font-medium"
          >
            <FileText size={14} /> Export PDF
          </button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <h3 className="font-semibold text-gray-900">12-Month Spending Trend</h3>
        </CardHeader>
        <CardBody>
          <MonthlyTrendChart data={trend12} stacked />
        </CardBody>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <h3 className="font-semibold text-gray-900">Category Breakdown</h3>
          </CardHeader>
          <CardBody>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={categoryBarData} layout="vertical" margin={{ top: 0, right: 20, left: 80, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11 }} tickFormatter={(v) => `$${v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v}`} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} width={80} />
                <Tooltip formatter={(v) => [`$${Number(v).toFixed(2)}`]} />
                <Bar dataKey="value" radius={[0, 6, 6, 0]}>
                  {categoryBarData.map((entry) => <Cell key={entry.name} fill={entry.fill} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="font-semibold text-gray-900">Spend by Category (Pie)</h3>
          </CardHeader>
          <CardBody>
            <SpendByCategoryChart data={byCategory} />
          </CardBody>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <h3 className="font-semibold text-gray-900">Cash Flow — Income vs Expenses</h3>
          <p className="text-xs text-gray-400 mt-0.5">Income shown as estimated $5,000/month baseline</p>
        </CardHeader>
        <CardBody>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={cashFlowData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `$${v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v}`} />
              <Tooltip formatter={(v) => [`$${Number(v).toFixed(2)}`]} />
              <Line type="monotone" dataKey="income" name="Income" stroke="#22c55e" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="expenses" name="Expenses" stroke="#4f6ef7" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="net" name="Net" stroke="#f59e0b" strokeWidth={2} strokeDasharray="4 2" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </CardBody>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Essentials', value: essentials, color: 'bg-brand-500' },
          { label: 'Lifestyle', value: lifestyle, color: 'bg-orange-400' },
          { label: 'Total', value: essentials + lifestyle, color: 'bg-gray-700' },
        ].map((s) => (
          <Card key={s.label}>
            <CardBody className="flex items-center gap-3">
              <div className={`w-3 h-10 rounded-full ${s.color}`} />
              <div>
                <p className="text-xs text-gray-400">{s.label} Spend</p>
                <p className="text-xl font-bold text-gray-900">{fmt(s.value)}</p>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>
    </div>
  )
}
