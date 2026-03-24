import { AlertTriangle, XCircle, Info } from 'lucide-react'

type Type = 'warning' | 'error' | 'info'

const config = {
  warning: { icon: AlertTriangle, bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-800', icon_: 'text-amber-500' },
  error: { icon: XCircle, bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-800', icon_: 'text-red-500' },
  info: { icon: Info, bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-800', icon_: 'text-blue-500' },
}

interface Props {
  type?: Type
  message: string
}

export default function Alert({ type = 'info', message }: Props) {
  const { icon: Icon, bg, border, text, icon_ } = config[type]
  return (
    <div className={`flex items-start gap-2.5 px-4 py-3 rounded-lg border ${bg} ${border}`}>
      <Icon size={16} className={`mt-0.5 shrink-0 ${icon_}`} />
      <p className={`text-sm ${text}`}>{message}</p>
    </div>
  )
}
