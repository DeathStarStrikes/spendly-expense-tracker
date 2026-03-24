import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

interface DataPoint {
  month: string
  total: number
  essentials: number
  lifestyle: number
}

interface Props {
  data: DataPoint[]
  stacked?: boolean
}

export default function MonthlyTrendChart({ data, stacked = false }: Props) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis dataKey="month" tick={{ fontSize: 12 }} />
        <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `$${v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v}`} />
        <Tooltip formatter={(v) => [`$${Number(v).toFixed(2)}`]} />
        <Legend iconType="circle" iconSize={8} />
        {stacked ? (
          <>
            <Bar dataKey="essentials" name="Essentials" stackId="a" fill="#4f6ef7" radius={[0, 0, 0, 0]} />
            <Bar dataKey="lifestyle" name="Lifestyle" stackId="a" fill="#f97316" radius={[4, 4, 0, 0]} />
          </>
        ) : (
          <Bar dataKey="total" name="Total Spend" fill="#4f6ef7" radius={[4, 4, 0, 0]} />
        )}
      </BarChart>
    </ResponsiveContainer>
  )
}
