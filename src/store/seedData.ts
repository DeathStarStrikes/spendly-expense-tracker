import type { Budget, Expense, RecurringExpense } from '../types'

const now = new Date()
const y = now.getFullYear()
const m = String(now.getMonth() + 1).padStart(2, '0')
const prev = String(now.getMonth()).padStart(2, '0') || '12'
const prevY = now.getMonth() === 0 ? y - 1 : y
const prev2 = String(now.getMonth() - 1 > 0 ? now.getMonth() - 1 : now.getMonth() + 11).padStart(2, '0')
const prev2Y = now.getMonth() <= 1 ? y - 1 : y

const d = (day: number, month = m, year = y) =>
  `${year}-${month}-${String(day).padStart(2, '0')}`

export const seedExpenses: Expense[] = [
  // Current month
  { id: 'e1', date: d(1), amount: 2200, merchant: 'Landlord', description: 'Monthly rent', category: 'rent', tags: ['fixed'], isRecurring: true, recurringId: 'r1' },
  { id: 'e2', date: d(2), amount: 89, merchant: 'Whole Foods', description: 'Grocery shopping', category: 'groceries', tags: ['food'], isRecurring: false },
  { id: 'e3', date: d(3), amount: 15.99, merchant: 'Netflix', description: 'Netflix subscription', category: 'subscriptions', tags: ['streaming'], isRecurring: true, recurringId: 'r2' },
  { id: 'e4', date: d(4), amount: 9.99, merchant: 'Spotify', description: 'Spotify premium', category: 'subscriptions', tags: ['music'], isRecurring: true, recurringId: 'r3' },
  { id: 'e5', date: d(5), amount: 55, merchant: 'Shell', description: 'Gas station fill up', category: 'transport', tags: ['car'], isRecurring: false },
  { id: 'e6', date: d(6), amount: 120, merchant: 'ConEd', description: 'Electric bill', category: 'utilities', tags: ['fixed'], isRecurring: true, recurringId: 'r5' },
  { id: 'e7', date: d(7), amount: 45, merchant: 'Chipotle', description: 'Lunch with team', category: 'dining', tags: ['lunch', 'work'], isRecurring: false },
  { id: 'e8', date: d(8), amount: 320, merchant: 'Amazon', description: 'Online shopping', category: 'shopping', tags: ['online'], isRecurring: false },
  { id: 'e9', date: d(9), amount: 18, merchant: 'Subway', description: 'Monthly metro card', category: 'transport', tags: ['commute'], isRecurring: true },
  { id: 'e10', date: d(10), amount: 65, merchant: 'Planet Fitness', description: 'Gym membership', category: 'health', tags: ['fitness'], isRecurring: true, recurringId: 'r4' },
  { id: 'e11', date: d(11), amount: 12.99, merchant: 'GitHub', description: 'GitHub Pro', category: 'software', tags: ['dev'], isRecurring: true, recurringId: 'r6' },
  { id: 'e12', date: d(12), amount: 78, merchant: "Trader Joe's", description: 'Weekly groceries', category: 'groceries', tags: ['food'], isRecurring: false },
  { id: 'e13', date: d(14), amount: 85, merchant: 'AT&T', description: 'Mobile phone bill', category: 'bills', tags: ['fixed'], isRecurring: true },
  { id: 'e14', date: d(15), amount: 210, merchant: 'Delta Airlines', description: 'Weekend trip flight', category: 'travel', tags: ['vacation', 'flight'], isRecurring: false },
  { id: 'e15', date: d(16), amount: 130, merchant: 'Marriott', description: 'Hotel stay', category: 'travel', tags: ['vacation', 'hotel'], isRecurring: false },
  { id: 'e16', date: d(17), amount: 38, merchant: 'Olive Garden', description: 'Dinner out', category: 'dining', tags: ['dinner'], isRecurring: false },
  { id: 'e17', date: d(18), amount: 29.99, merchant: 'Adobe', description: 'Creative Cloud plan', category: 'software', tags: ['design'], isRecurring: true },
  { id: 'e18', date: d(20), amount: 92, merchant: "Macy's", description: 'Clothing purchase', category: 'shopping', tags: ['clothes'], isRecurring: false },
  { id: 'e19', date: d(21), amount: 22, merchant: 'AMC Theaters', description: 'Movie night', category: 'entertainment', tags: ['movies'], isRecurring: false },
  { id: 'e20', date: d(22), amount: 56, merchant: 'Costco', description: 'Bulk grocery run', category: 'groceries', tags: ['food', 'bulk'], isRecurring: false },

  // Previous month
  { id: 'e21', date: d(1, prev, prevY), amount: 2200, merchant: 'Landlord', description: 'Monthly rent', category: 'rent', tags: ['fixed'], isRecurring: true, recurringId: 'r1' },
  { id: 'e22', date: d(4, prev, prevY), amount: 9.99, merchant: 'Spotify', description: 'Spotify premium', category: 'subscriptions', tags: ['music'], isRecurring: true, recurringId: 'r3' },
  { id: 'e23', date: d(5, prev, prevY), amount: 110, merchant: 'Whole Foods', description: 'Grocery run', category: 'groceries', tags: ['food'], isRecurring: false },
  { id: 'e24', date: d(8, prev, prevY), amount: 15.99, merchant: 'Netflix', description: 'Netflix subscription', category: 'subscriptions', tags: ['streaming'], isRecurring: true, recurringId: 'r2' },
  { id: 'e25', date: d(10, prev, prevY), amount: 65, merchant: 'Planet Fitness', description: 'Gym membership', category: 'health', tags: ['fitness'], isRecurring: true, recurringId: 'r4' },
  { id: 'e26', date: d(12, prev, prevY), amount: 450, merchant: 'United Airlines', description: 'Business trip flight', category: 'travel', tags: ['business', 'flight'], isRecurring: false },
  { id: 'e27', date: d(15, prev, prevY), amount: 280, merchant: 'Best Buy', description: 'Electronics purchase', category: 'shopping', tags: ['electronics'], isRecurring: false },
  { id: 'e28', date: d(18, prev, prevY), amount: 62, merchant: 'The Cheesecake Factory', description: 'Birthday dinner', category: 'dining', tags: ['dinner', 'birthday'], isRecurring: false },
  { id: 'e29', date: d(22, prev, prevY), amount: 120, merchant: 'ConEd', description: 'Electric bill', category: 'utilities', tags: ['fixed'], isRecurring: true, recurringId: 'r5' },
  { id: 'e30', date: d(25, prev, prevY), amount: 85, merchant: 'AT&T', description: 'Mobile phone bill', category: 'bills', tags: ['fixed'], isRecurring: true },

  // Two months ago
  { id: 'e31', date: d(1, prev2, prev2Y), amount: 2200, merchant: 'Landlord', description: 'Monthly rent', category: 'rent', tags: ['fixed'], isRecurring: true, recurringId: 'r1' },
  { id: 'e32', date: d(3, prev2, prev2Y), amount: 95, merchant: 'Trader Joe\'s', description: 'Groceries', category: 'groceries', tags: ['food'], isRecurring: false },
  { id: 'e33', date: d(6, prev2, prev2Y), amount: 15.99, merchant: 'Netflix', description: 'Netflix subscription', category: 'subscriptions', tags: ['streaming'], isRecurring: true },
  { id: 'e34', date: d(10, prev2, prev2Y), amount: 65, merchant: 'Planet Fitness', description: 'Gym membership', category: 'health', tags: ['fitness'], isRecurring: true },
  { id: 'e35', date: d(14, prev2, prev2Y), amount: 190, merchant: 'H&M', description: 'Seasonal shopping', category: 'shopping', tags: ['clothes'], isRecurring: false },
  { id: 'e36', date: d(16, prev2, prev2Y), amount: 75, merchant: 'Sushi Palace', description: 'Sushi dinner', category: 'dining', tags: ['dinner'], isRecurring: false },
  { id: 'e37', date: d(20, prev2, prev2Y), amount: 115, merchant: 'ConEd', description: 'Electric bill', category: 'utilities', tags: ['fixed'], isRecurring: true },
  { id: 'e38', date: d(23, prev2, prev2Y), amount: 48, merchant: 'Uber', description: 'Ride to airport', category: 'transport', tags: ['ride'], isRecurring: false },
  { id: 'e39', date: d(26, prev2, prev2Y), amount: 35, merchant: 'Ticketmaster', description: 'Concert tickets', category: 'entertainment', tags: ['concert'], isRecurring: false },
]

export const seedBudget: Budget = {
  id: 'b1',
  month: `${y}-${m}`,
  essentials: [
    { category: 'rent', limit: 2300 },
    { category: 'groceries', limit: 400 },
    { category: 'utilities', limit: 150 },
    { category: 'transport', limit: 200 },
    { category: 'bills', limit: 100 },
    { category: 'health', limit: 150 },
  ],
  lifestyle: [
    { category: 'dining', limit: 150 },
    { category: 'shopping', limit: 300 },
    { category: 'entertainment', limit: 100 },
    { category: 'subscriptions', limit: 60 },
    { category: 'software', limit: 80 },
    { category: 'travel', limit: 500 },
    { category: 'other', limit: 100 },
  ],
}

export const seedRecurring: RecurringExpense[] = [
  { id: 'r1', name: 'Monthly Rent', amount: 2200, category: 'rent', frequency: 'monthly', nextDate: d(1, m, y), lastSeen: d(1), active: true },
  { id: 'r2', name: 'Netflix', amount: 15.99, category: 'subscriptions', frequency: 'monthly', nextDate: d(3, m, y), lastSeen: d(3), active: true },
  { id: 'r3', name: 'Spotify Premium', amount: 9.99, category: 'subscriptions', frequency: 'monthly', nextDate: d(4, m, y), lastSeen: d(4), active: true },
  { id: 'r4', name: 'Planet Fitness', amount: 65, category: 'health', frequency: 'monthly', nextDate: d(10, m, y), lastSeen: d(10), active: true },
  { id: 'r5', name: 'Electric Bill (ConEd)', amount: 120, category: 'utilities', frequency: 'monthly', nextDate: d(6, m, y), lastSeen: d(6), active: true },
  { id: 'r6', name: 'GitHub Pro', amount: 12.99, category: 'software', frequency: 'monthly', nextDate: d(11, m, y), lastSeen: d(11), active: true },
]
