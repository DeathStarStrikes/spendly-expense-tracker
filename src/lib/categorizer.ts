import type { Category } from '../types'

const rules: Array<{ keywords: string[]; category: Category }> = [
  { keywords: ['rent', 'landlord', 'lease', 'mortgage'], category: 'rent' },
  { keywords: ['grocery', 'groceries', 'supermarket', 'whole foods', "trader joe", 'costco', 'safeway', 'kroger', 'aldi'], category: 'groceries' },
  { keywords: ['electric', 'gas bill', 'water bill', 'utility', 'coned', 'pge', 'internet', 'cable', 'comcast', 'verizon fios'], category: 'utilities' },
  { keywords: ['uber', 'lyft', 'taxi', 'metro', 'subway', 'bus', 'gas station', 'shell', 'bp', 'exxon', 'parking', 'toll', 'commute'], category: 'transport' },
  { keywords: ['at&t', 'tmobile', 't-mobile', 'verizon', 'sprint', 'phone bill', 'insurance', 'loan', 'credit card'], category: 'bills' },
  { keywords: ['flight', 'airline', 'hotel', 'airbnb', 'booking', 'expedia', 'marriott', 'hilton', 'delta', 'united', 'american airlines', 'trip', 'vacation', 'resort'], category: 'travel' },
  { keywords: ['restaurant', 'cafe', 'coffee', 'chipotle', 'mcdonald', 'starbucks', 'doordash', 'ubereats', 'grubhub', 'sushi', 'pizza', 'burger', 'dining', 'lunch', 'dinner', 'breakfast', 'food delivery', 'cheesecake factory', 'olive garden'], category: 'dining' },
  { keywords: ['amazon', 'ebay', 'walmart', 'target', 'bestbuy', 'best buy', 'apple store', 'nordstrom', 'macys', "macy's", 'h&m', 'zara', 'shopping', 'clothing', 'clothes', 'apparel', 'electronics'], category: 'shopping' },
  { keywords: ['netflix', 'hulu', 'disney', 'hbo', 'spotify', 'apple music', 'youtube premium', 'amazon prime', 'subscription', 'audible', 'patreon'], category: 'subscriptions' },
  { keywords: ['github', 'adobe', 'notion', 'figma', 'slack', 'zoom', 'dropbox', 'aws', 'heroku', 'digitalocean', 'software', 'saas', 'license', 'creative cloud'], category: 'software' },
  { keywords: ['gym', 'fitness', 'yoga', 'doctor', 'pharmacy', 'cvs', 'walgreens', 'hospital', 'dentist', 'health', 'medical', 'therapy', 'wellness'], category: 'health' },
  { keywords: ['cinema', 'theater', 'concert', 'ticket', 'netflix', 'game', 'steam', 'playstation', 'xbox', 'event', 'entertainment', 'ticketmaster'], category: 'entertainment' },
]

export function autoCategorize(description: string): Category {
  const lower = description.toLowerCase()
  for (const rule of rules) {
    if (rule.keywords.some((kw) => lower.includes(kw))) {
      return rule.category
    }
  }
  return 'other'
}
