import { LayoutDashboard, Receipt, Wallet, BarChart2, RefreshCw, X } from 'lucide-react'

export type Page = 'dashboard' | 'transactions' | 'budgets' | 'analytics' | 'recurring'

const nav: Array<{ id: Page; label: string; icon: React.ReactNode }> = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
  { id: 'transactions', label: 'Transactions', icon: <Receipt size={18} /> },
  { id: 'budgets', label: 'Budgets', icon: <Wallet size={18} /> },
  { id: 'analytics', label: 'Analytics', icon: <BarChart2 size={18} /> },
  { id: 'recurring', label: 'Recurring', icon: <RefreshCw size={18} /> },
]

interface Props {
  current: Page
  onChange: (p: Page) => void
  mobileOpen: boolean
  onClose: () => void
}

export default function Sidebar({ current, onChange, mobileOpen, onClose }: Props) {
  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-20 lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed top-0 left-0 h-full w-60 bg-gray-900 text-white flex flex-col z-30 transition-transform duration-200
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:z-auto`}
      >
        <div className="flex items-center justify-between px-5 py-5 border-b border-gray-800">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center">
              <Wallet size={16} className="text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight">Spendly</span>
          </div>
          <button onClick={onClose} className="lg:hidden text-gray-400 hover:text-white">
            <X size={18} />
          </button>
        </div>
        <nav className="flex-1 py-4 px-3 space-y-1">
          {nav.map((item) => (
            <button
              key={item.id}
              onClick={() => { onChange(item.id); onClose() }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                ${current === item.id
                  ? 'bg-brand-600 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>
        <div className="px-4 py-4 border-t border-gray-800">
          <p className="text-xs text-gray-500">v1.0.0 — Demo Mode</p>
        </div>
      </aside>
    </>
  )
}
