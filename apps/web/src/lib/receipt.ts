import { mockProperties, type Property } from '../features/citizen/mockProperties'
import type { PaymentRecord } from './payments'

export interface ReceiptData {
  record: PaymentRecord
  property: Property | null
}

function readStoredPayments(): PaymentRecord[] {
  try {
    const parsed = JSON.parse(localStorage.getItem('hallisetu_payments') || '[]') as PaymentRecord[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function findReceiptData(transactionId: string): ReceiptData | null {
  const all = readStoredPayments()
  const localRecord = all.find((p) => p.transactionId === transactionId)
  if (localRecord) {
    const prop = mockProperties.find((p) => p.propertyId === localRecord.propertyId) || null
    return { record: localRecord, property: prop }
  }
  for (const prop of mockProperties) {
    const tx = prop.transactions.find((t) => t.id === transactionId)
    if (tx) {
      return {
        record: {
          transactionId: tx.id,
          propertyId: prop.propertyId,
          amount: tx.amount,
          method: 'Demo Payment',
          date: tx.date,
          financialYear: '2026-27',
        },
        property: prop,
      }
    }
  }
  return null
}

export function buildReceiptText(data: ReceiptData): string {
  const { record, property } = data
  const lines: string[] = ['HalliSetu — Demo Receipt', '']
  lines.push(`Transaction ID: ${record.transactionId}`)
  lines.push(`Property ID: ${record.propertyId}`)
  if (property) {
    lines.push(`Owner: ${property.ownerName}`)
    lines.push(`Property Type: ${property.propertyType}`)
    lines.push(`Village: ${property.village}`)
    lines.push(`Taluk: ${property.taluk}`)
    lines.push(`District: ${property.district}`)
  }
  lines.push(`Amount: ₹${record.amount}`)
  lines.push(`Date: ${record.date}`)
  lines.push(`Financial Year: ${record.financialYear}`)
  lines.push(`Method: ${record.method}`)
  lines.push('Disclaimer: Demo data · Simulated payment')
  return lines.join('\n')
}

export function downloadReceiptFile(data: ReceiptData): void {
  const text = buildReceiptText(data)
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `Hallisetu-Receipt-${data.record.transactionId}.txt`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
