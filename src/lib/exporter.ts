import type { Expense } from '../types'
import { CATEGORY_LABELS } from '../types'
import jsPDF from 'jspdf'

export function exportCSV(expenses: Expense[], filename = 'expenses.csv'): void {
  const headers = ['Date', 'Merchant', 'Description', 'Category', 'Amount', 'Tags', 'Recurring']
  const rows = expenses.map((e) => [
    e.date,
    `"${e.merchant}"`,
    `"${e.description}"`,
    CATEGORY_LABELS[e.category],
    e.amount.toFixed(2),
    `"${e.tags.join(', ')}"`,
    e.isRecurring ? 'Yes' : 'No',
  ])
  const csv = [headers, ...rows].map((r) => r.join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

export function exportPDF(expenses: Expense[], month: string): void {
  const doc = new jsPDF()
  const total = expenses.reduce((s, e) => s + e.amount, 0)

  doc.setFontSize(18)
  doc.text(`Expense Report — ${month}`, 14, 20)

  doc.setFontSize(12)
  doc.text(`Total Spend: $${total.toFixed(2)}`, 14, 32)

  doc.setFontSize(10)
  const headers = ['Date', 'Merchant', 'Category', 'Amount']
  const colX = [14, 45, 110, 160]
  let y = 44

  doc.setFont('helvetica', 'bold')
  headers.forEach((h, i) => doc.text(h, colX[i], y))
  y += 6
  doc.setFont('helvetica', 'normal')

  for (const e of expenses) {
    if (y > 270) {
      doc.addPage()
      y = 20
    }
    doc.text(e.date, colX[0], y)
    doc.text(e.merchant.slice(0, 28), colX[1], y)
    doc.text(CATEGORY_LABELS[e.category], colX[2], y)
    doc.text(`$${e.amount.toFixed(2)}`, colX[3], y)
    y += 7
  }

  doc.save(`expense-report-${month}.pdf`)
}
