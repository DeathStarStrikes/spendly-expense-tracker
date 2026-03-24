import type { Budget, Category, Expense } from '../types'
import { ESSENTIALS_CATEGORIES } from '../types'

export function getMonthExpenses(expenses: Expense[], month: string): Expense[] {
  return expenses.filter((e) => e.date.startsWith(month))
}

export function totalSpend(expenses: Expense[]): number {
  return expenses.reduce((sum, e) => sum + e.amount, 0)
}

export function spendByCategory(expenses: Expense[]): Record<Category, number> {
  const result = {} as Record<Category, number>
  for (const e of expenses) {
    result[e.category] = (result[e.category] || 0) + e.amount
  }
  return result
}

export function essentialsVsLifestyle(expenses: Expense[]): { essentials: number; lifestyle: number } {
  let essentials = 0
  let lifestyle = 0
  for (const e of expenses) {
    if (ESSENTIALS_CATEGORIES.includes(e.category)) {
      essentials += e.amount
    } else {
      lifestyle += e.amount
    }
  }
  return { essentials, lifestyle }
}

export function getCategorySpent(expenses: Expense[], category: Category): number {
  return expenses.filter((e) => e.category === category).reduce((s, e) => s + e.amount, 0)
}

export function getBudgetProgress(
  budget: Budget,
  expenses: Expense[]
): Array<{ category: Category; limit: number; spent: number; pct: number; over: boolean; warning: boolean }> {
  const all = [...budget.essentials, ...budget.lifestyle]
  return all.map(({ category, limit }) => {
    const spent = getCategorySpent(expenses, category)
    const pct = limit > 0 ? (spent / limit) * 100 : 0
    return { category, limit, spent, pct, over: spent > limit, warning: pct >= 80 && spent <= limit }
  })
}

export function getMonthlyTrend(
  expenses: Expense[],
  months: number = 6
): Array<{ month: string; total: number; essentials: number; lifestyle: number }> {
  const now = new Date()
  const result = []
  for (let i = months - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
    const label = d.toLocaleString('default', { month: 'short', year: '2-digit' })
    const monthExp = getMonthExpenses(expenses, key)
    const { essentials, lifestyle } = essentialsVsLifestyle(monthExp)
    result.push({ month: label, total: essentials + lifestyle, essentials, lifestyle })
  }
  return result
}
