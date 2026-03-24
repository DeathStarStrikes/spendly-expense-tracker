interface Props {
  value: number
  max: number
  color?: string
  className?: string
}

export default function ProgressBar({ value, max, color, className = '' }: Props) {
  const pct = max > 0 ? Math.min((value / max) * 100, 100) : 0
  const barColor = color
    ? color
    : pct >= 100
    ? 'bg-red-500'
    : pct >= 80
    ? 'bg-amber-400'
    : 'bg-brand-500'

  return (
    <div className={`w-full h-2 bg-gray-100 rounded-full overflow-hidden ${className}`}>
      <div
        className={`h-full rounded-full transition-all duration-300 ${barColor}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}
