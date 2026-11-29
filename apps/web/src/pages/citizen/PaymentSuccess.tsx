import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'

interface PaymentRecord {
  transactionId: string
  propertyId: string
  amount: number
  method: string
  date: string
  financialYear: string
}

export function PaymentSuccess() {
  const navigate = useNavigate()
  const id = sessionStorage.getItem('lastTransactionId')
  const record = useMemo<PaymentRecord | null>(() => {
    if (!id) return null
    const all: PaymentRecord[] = JSON.parse(localStorage.getItem('hallisetu_payments') || '[]')
    return all.find((p) => p.transactionId === id) || null
  }, [id])

  if (!id) {
    navigate('/citizen/dashboard')
    return null
  }
  if (!record) return null

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#2C2C2A] p-4 flex items-center justify-center">
      <div className="w-full max-w-md rounded-2xl border border-[#D3D1C7] bg-white p-6 space-y-3">
        <h1 className="text-2xl font-semibold text-[#0F6E56]">Payment Successful</h1>
        <p className="text-sm">Transaction ID: {record.transactionId}</p>
        <p className="text-sm">Property ID: {record.propertyId}</p>
        <p className="text-sm">Amount: ₹{record.amount}</p>
        <p className="text-sm">Method: {record.method}</p>
        <p className="text-sm">Date: {new Date(record.date).toLocaleString()}</p>
        <p className="text-sm">Financial Year: {record.financialYear}</p>
        <p className="text-xs text-[#5F5E5A]">Demo data · Simulated payment</p>
        <div className="flex gap-3">
          <button onClick={() => navigate(`/citizen/receipt/${record.transactionId}`)} className="flex-1 min-h-12 rounded-xl bg-[#0F6E56] text-white hover:bg-[#085041]">
            View Receipt
          </button>
          <button onClick={() => navigate('/citizen/dashboard')} className="flex-1 min-h-12 rounded-xl border border-[#D3D1C7] hover:border-[#0F6E56]">
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  )
}
