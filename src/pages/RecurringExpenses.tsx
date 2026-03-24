import { useState } from 'react'
import { Plus, Pencil, Trash2, Power, RefreshCw } from 'lucide-react'
import { useExpenseStore } from '../store/useExpenseStore'
import type { Category, RecurringExpense, RecurringFrequency } from '../types'
import { CATEGORY_LABELS } from '../types'
import Modal from '../components/ui/Modal'
import Badge from '../components/ui/Badge'
import { Card, CardHeader, CardBody } from '../components/ui/Card'

function fmt(n: number) { return n.toLocaleString('en-US', { style: 'currency', currency: 'USD' }) }

const ALL_CATEGORIES = Object.keys(CATEGORY_LABELS) as Category[]

interface FormState {
  name: string
  amount: string
  category: Category
  frequency: RecurringFrequency
  nextDate: string
}

const defaultForm = (): FormState => ({
  name: '',
  amount: '',
  category: 'subscriptions',
  frequency: 'monthly',
  nextDate: new Date().toISOString().split('T')[0],
})

function RecurringForm({ initial, onSave, onCancel }: {
  initial?: RecurringExpense
  onSave: (data: Omit<RecurringExpense, 'id' | 'lastSeen' | 'active'> & { id?: string }) => void
  onCancel: () => void
}) {
  const [form, setForm] = useState<FormState>(
    initial
      ? { name: initial.name, amount: String(initial.amount), category: initial.category, frequency: initial.frequency, nextDate: initial.nextDate }
      : defaultForm()
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave({
      ...(initial ? { id: initial.id } : {}),
      name: form.name,
      amount: parseFloat(form.amount) || 0,
      category: form.category,
      frequency: form.frequency,
      nextDate: form.nextDate,
    })
  }

  const inputClass = 'w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500'

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
        <input type="text" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className={inputClass} placeholder="e.g. Netflix" required />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Amount ($)</label>
          <input type="number" step="0.01" min="0" value={form.amount} onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))} className={inputClass} required />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Frequency</label>
          <select value={form.frequency} onChange={(e) => setForm((f) => ({ ...f, frequency: e.target.value as RecurringFrequency }))} className={inputClass}>
            <option value="monthly">Monthly</option>
            <option value="weekly">Weekly</option>
            <option value="yearly">Yearly</option>
          </select>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
        <select value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value as Category }))} className={inputClass}>
          {ALL_CATEGORIES.map((c) => <option key={c} value={c}>{CATEGORY_LABELS[c]}</option>)}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Next Expected Date</label>
        <input type="date" value={form.nextDate} onChange={(e) => setForm((f) => ({ ...f, nextDate: e.target.value }))} className={inputClass} />
      </div>
      <div className="flex justify-end gap-2 pt-2">
        <button type="button" onClick={onCancel} className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">Cancel</button>
        <button type="submit" className="px-4 py-2 text-sm bg-brand-500 text-white rounded-lg hover:bg-brand-600 font-medium">Save</button>
      </div>
    </form>
  )
}

const FREQ_LABELS: Record<RecurringFrequency, string> = { monthly: 'Monthly', weekly: 'Weekly', yearly: 'Yearly' }
const FREQ_VARIANT: Record<RecurringFrequency, 'info' | 'success' | 'default'> = { monthly: 'info', weekly: 'success', yearly: 'default' }

export default function RecurringExpenses() {
  const { recurring, addRecurring, updateRecurring, deleteRecurring, toggleRecurring } = useExpenseStore()
  const [modal, setModal] = useState<'add' | 'edit' | null>(null)
  const [editing, setEditing] = useState<RecurringExpense | null>(null)
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)

  const active = recurring.filter((r) => r.active)
  const inactive = recurring.filter((r) => !r.active)
  const monthlyTotal = active.reduce((s, r) => {
    if (r.frequency === 'monthly') return s + r.amount
    if (r.frequency === 'weekly') return s + r.amount * 4.33
    if (r.frequency === 'yearly') return s + r.amount / 12
    return s
  }, 0)

  const handleSave = (data: Omit<RecurringExpense, 'id' | 'lastSeen' | 'active'> & { id?: string }) => {
    const today = new Date().toISOString().split('T')[0]
    if (data.id) {
      const existing = recurring.find((r) => r.id === data.id)!
      updateRecurring({ ...existing, ...data, id: data.id })
    } else {
      addRecurring({ ...data, id: Date.now().toString(), lastSeen: today, active: true })
    }
    setModal(null)
    setEditing(null)
  }

  const RecurringRow = ({ r }: { r: RecurringExpense }) => (
    <div className={`flex items-center gap-4 px-5 py-4 border-b border-gray-50 last:border-0 ${!r.active ? 'opacity-50' : ''}`}>
      <div className="w-9 h-9 rounded-xl bg-brand-50 flex items-center justify-center shrink-0">
        <RefreshCw size={16} className="text-brand-600" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <p className="text-sm font-semibold text-gray-900">{r.name}</p>
          <Badge variant={FREQ_VARIANT[r.frequency]}>{FREQ_LABELS[r.frequency]}</Badge>
          {!r.active && <Badge variant="outline">Inactive</Badge>}
        </div>
        <p className="text-xs text-gray-400 mt-0.5">{CATEGORY_LABELS[r.category]} · Next: {r.nextDate}</p>
      </div>
      <div className="text-right shrink-0">
        <p className="text-sm font-bold text-gray-900">{fmt(r.amount)}</p>
        <p className="text-xs text-gray-400">per {r.frequency.replace('ly', '')}</p>
      </div>
      <div className="flex items-center gap-1 shrink-0">
        <button onClick={() => toggleRecurring(r.id)} title={r.active ? 'Deactivate' : 'Activate'}
          className={`p-1.5 rounded-lg text-sm ${r.active ? 'hover:bg-red-50 text-gray-400 hover:text-red-500' : 'hover:bg-green-50 text-gray-400 hover:text-green-600'}`}>
          <Power size={14} />
        </button>
        <button onClick={() => { setEditing(r); setModal('edit') }} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400">
          <Pencil size={14} />
        </button>
        <button onClick={() => setConfirmDelete(r.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500">
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex gap-4">
          <div>
            <p className="text-xs text-gray-500">Monthly Recurring Total</p>
            <p className="text-2xl font-bold text-gray-900">{fmt(monthlyTotal)}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Active</p>
            <p className="text-2xl font-bold text-brand-600">{active.length}</p>
          </div>
        </div>
        <button
          onClick={() => setModal('add')}
          className="flex items-center gap-1.5 px-4 py-2 bg-brand-500 text-white rounded-lg text-sm font-medium hover:bg-brand-600"
        >
          <Plus size={16} /> Add Recurring
        </button>
      </div>

      <Card>
        <CardHeader>
          <h3 className="font-semibold text-gray-900">Active Recurring Payments</h3>
        </CardHeader>
        {active.length === 0 ? (
          <CardBody><p className="text-sm text-gray-400 text-center py-4">No active recurring payments</p></CardBody>
        ) : (
          active.sort((a, b) => a.nextDate.localeCompare(b.nextDate)).map((r) => <RecurringRow key={r.id} r={r} />)
        )}
      </Card>

      {inactive.length > 0 && (
        <Card>
          <CardHeader>
            <h3 className="font-semibold text-gray-900">Inactive</h3>
          </CardHeader>
          {inactive.map((r) => <RecurringRow key={r.id} r={r} />)}
        </Card>
      )}

      <Modal open={modal === 'add'} onClose={() => setModal(null)} title="Add Recurring Expense">
        <RecurringForm onSave={handleSave} onCancel={() => setModal(null)} />
      </Modal>
      <Modal open={modal === 'edit'} onClose={() => { setModal(null); setEditing(null) }} title="Edit Recurring Expense">
        {editing && <RecurringForm initial={editing} onSave={handleSave} onCancel={() => { setModal(null); setEditing(null) }} />}
      </Modal>
      <Modal open={!!confirmDelete} onClose={() => setConfirmDelete(null)} title="Delete Recurring Expense">
        <div className="p-6 space-y-4">
          <p className="text-sm text-gray-600">Are you sure you want to delete this recurring expense?</p>
          <div className="flex justify-end gap-2">
            <button onClick={() => setConfirmDelete(null)} className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">Cancel</button>
            <button onClick={() => { deleteRecurring(confirmDelete!); setConfirmDelete(null) }} className="px-4 py-2 text-sm bg-red-500 text-white rounded-lg hover:bg-red-600 font-medium">Delete</button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
