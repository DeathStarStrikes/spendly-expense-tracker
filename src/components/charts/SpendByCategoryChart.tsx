import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { CATEGORY_COLORS, CATEGORY_LABELS, type Category } from '../../types'

interface Props {
  data: Record<Category, number>
}

export default function SpendByCategoryChart({ data }: Props) {
  const chartData = Object.entries(data)
    .filter(([, v]) => v > 0)
    .map(([key, value]) => ({
      name: CATEGORY_LABELS[key as Category],
      value: Math.round(value * 100) / 100,
      color: CATEGORY_COLORS[key as Category],
    }))
    .sort((a, b) => b.value - a.value)

  if (chartData.length === 0) return <p className="text-sm text-gray-400 text-center py-8">No data</p>

  return (
    <ResponsiveContainer width="100%" height={280}>
      <PieChart>
        <Pie
          data={chartData}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={100}
          paddingAngle={2}
          dataKey="value"
        >
          {chartData.map((entry) => (
            <Cell key={entry.name} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip formatter={(v) => [`$${Number(v).toFixed(2)}`, 'Amount']} />
        <Legend iconType="circle" iconSize={8} />
      </PieChart>
    </ResponsiveContainer>
  )
}
