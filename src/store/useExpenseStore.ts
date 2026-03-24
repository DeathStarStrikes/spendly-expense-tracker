import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Budget, CategoryLimit, Expense, RecurringExpense } from '../types'
import { seedBudget, seedExpenses, seedRecurring } from './seedData'

interface ExpenseStore {
  expenses: Expense[]
  budgets: Budget[]
  recurring: RecurringExpense[]
  currentMonth: string

  addExpense: (e: Expense) => void
  updateExpense: (e: Expense) => void
  deleteExpense: (id: string) => void

  addBudget: (b: Budget) => void
  updateBudget: (b: Budget) => void
  updateCategoryLimit: (budgetId: string, type: 'essentials' | 'lifestyle', limit: CategoryLimit) => void

  addRecurring: (r: RecurringExpense) => void
  updateRecurring: (r: RecurringExpense) => void
  deleteRecurring: (id: string) => void
  toggleRecurring: (id: string) => void

  setCurrentMonth: (month: string) => void
}

const today = new Date()
const defaultMonth = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`

export const useExpenseStore = create<ExpenseStore>()(
  persist(
    (set) => ({
      expenses: seedExpenses,
      budgets: [seedBudget],
      recurring: seedRecurring,
      currentMonth: defaultMonth,

      addExpense: (e) => set((s) => ({ expenses: [e, ...s.expenses] })),
      updateExpense: (e) =>
        set((s) => ({ expenses: s.expenses.map((x) => (x.id === e.id ? e : x)) })),
      deleteExpense: (id) =>
        set((s) => ({ expenses: s.expenses.filter((x) => x.id !== id) })),

      addBudget: (b) => set((s) => ({ budgets: [...s.budgets, b] })),
      updateBudget: (b) =>
        set((s) => ({ budgets: s.budgets.map((x) => (x.id === b.id ? b : x)) })),
      updateCategoryLimit: (budgetId, type, limit) =>
        set((s) => ({
          budgets: s.budgets.map((b) => {
            if (b.id !== budgetId) return b
            const updated = b[type].map((cl) =>
              cl.category === limit.category ? limit : cl
            )
            const exists = b[type].some((cl) => cl.category === limit.category)
            return { ...b, [type]: exists ? updated : [...b[type], limit] }
          }),
        })),

      addRecurring: (r) => set((s) => ({ recurring: [...s.recurring, r] })),
      updateRecurring: (r) =>
        set((s) => ({ recurring: s.recurring.map((x) => (x.id === r.id ? r : x)) })),
      deleteRecurring: (id) =>
        set((s) => ({ recurring: s.recurring.filter((x) => x.id !== id) })),
      toggleRecurring: (id) =>
        set((s) => ({
          recurring: s.recurring.map((x) =>
            x.id === id ? { ...x, active: !x.active } : x
          ),
        })),

      setCurrentMonth: (month) => set({ currentMonth: month }),
    }),
    { name: 'expense-tracker-store' }
  )
)
