export interface PaymentRecord {
  transactionId: string
  propertyId: string
  amount: number
  method: string
  date: string
  financialYear: string
}

const KEY = 'hallisetu_payments'

export function getPayments(propertyId: string): PaymentRecord[] {
  try {
    const all: PaymentRecord[] = JSON.parse(localStorage.getItem(KEY) || '[]')
    return all.filter((p) => p.propertyId === propertyId)
  } catch {
    return []
  }
}

export function addPayment(record: PaymentRecord) {
  const all: PaymentRecord[] = JSON.parse(localStorage.getItem(KEY) || '[]')
  all.push(record)
  localStorage.setItem(KEY, JSON.stringify(all))
}

export function genTransactionId() {
  return 'TXN-DEMO-' + Math.random().toString(36).slice(2, 8).toUpperCase()
}

export function totalPaidAmount(propertyId: string, basePaid: number): number {
  const payments = getPayments(propertyId)
  return basePaid + payments.reduce((sum, p) => sum + p.amount, 0)
}
