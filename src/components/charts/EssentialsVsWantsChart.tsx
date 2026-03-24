import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'

interface Props {
  essentials: number
  lifestyle: number
}

export default function EssentialsVsWantsChart({ essentials, lifestyle }: Props) {
  const data = [
    { name: 'Essentials', value: essentials, fill: '#4f6ef7' },
    { name: 'Lifestyle', value: lifestyle, fill: '#f97316' },
  ]

  return (
    <ResponsiveContainer width="100%" height={180}>
      <BarChart data={data} layout="vertical" margin={{ top: 0, right: 20, left: 20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
        <XAxis type="number" tick={{ fontSize: 12 }} tickFormatter={(v) => `$${v >= 1000 ? `${(v / 1000).toFixed(1)}k` : v}`} />
        <YAxis type="category" dataKey="name" tick={{ fontSize: 12 }} width={75} />
        <Tooltip formatter={(v) => [`$${Number(v).toFixed(2)}`]} />
        <Bar dataKey="value" radius={[0, 6, 6, 0]}>
          {data.map((entry) => (
            <Cell key={entry.name} fill={entry.fill} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
