export type Category =
  | 'rent'
  | 'groceries'
  | 'utilities'
  | 'transport'
  | 'bills'
  | 'travel'
  | 'dining'
  | 'shopping'
  | 'entertainment'
  | 'subscriptions'
  | 'software'
  | 'health'
  | 'other'

export type BudgetType = 'essentials' | 'lifestyle'

export const CATEGORY_LABELS: Record<Category, string> = {
  rent: 'Rent',
  groceries: 'Groceries',
  utilities: 'Utilities',
  transport: 'Transport',
  bills: 'Bills',
  travel: 'Travel',
  dining: 'Dining Out',
  shopping: 'Shopping',
  entertainment: 'Entertainment',
  subscriptions: 'Subscriptions',
  software: 'Software',
  health: 'Health',
  other: 'Other',
}

export const CATEGORY_COLORS: Record<Category, string> = {
  rent: '#6366f1',
  groceries: '#22c55e',
  utilities: '#f59e0b',
  transport: '#3b82f6',
  bills: '#ef4444',
  travel: '#8b5cf6',
  dining: '#f97316',
  shopping: '#ec4899',
  entertainment: '#14b8a6',
  subscriptions: '#06b6d4',
  software: '#84cc16',
  health: '#10b981',
  other: '#94a3b8',
}

export const ESSENTIALS_CATEGORIES: Category[] = [
  'rent',
  'groceries',
  'utilities',
  'transport',
  'bills',
  'health',
]

export const LIFESTYLE_CATEGORIES: Category[] = [
  'travel',
  'dining',
  'shopping',
  'entertainment',
  'subscriptions',
  'software',
  'other',
]

export interface Expense {
  id: string
  date: string
  amount: number
  merchant: string
  description: string
  category: Category
  tags: string[]
  isRecurring: boolean
  recurringId?: string
}

export interface CategoryLimit {
  category: Category
  limit: number
}

export interface Budget {
  id: string
  month: string
  essentials: CategoryLimit[]
  lifestyle: CategoryLimit[]
}

export type RecurringFrequency = 'monthly' | 'weekly' | 'yearly'

export interface RecurringExpense {
  id: string
  name: string
  amount: number
  category: Category
  frequency: RecurringFrequency
  nextDate: string
  lastSeen: string
  active: boolean
}
