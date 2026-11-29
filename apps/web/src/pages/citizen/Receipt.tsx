import { useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { mockProperties } from '../../features/citizen/mockProperties'

interface PaymentRecord {
  transactionId: string
  propertyId: string
  amount: number
  method: string
  date: string
  financialYear: string
}

export function Receipt() {
  const { transactionId } = useParams()
  const navigate = useNavigate()
  const record = useMemo<PaymentRecord | null>(() => {
    const all: PaymentRecord[] = JSON.parse(localStorage.getItem('hallisetu_payments') || '[]')
    return all.find((p) => p.transactionId === transactionId) || null
  }, [transactionId])

  if (!record) return <div className="p-6">Receipt not found.</div>

  const property = mockProperties.find((p) => p.propertyId === record.propertyId)

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#2C2C2A] p-4 flex items-center justify-center">
      <div id="receipt" className="w-full max-w-md rounded-2xl border border-[#D3D1C7] bg-white p-6 space-y-2">
        <h1 className="text-xl font-bold text-[#0F6E56]">HalliSetu</h1>
        <p className="text-sm text-[#5F5E5A]">Demo Receipt — Not an official government receipt</p>
        <hr className="my-2" />
        <p className="text-sm">Receipt No: {record.transactionId}</p>
        <p className="text-sm">Transaction ID: {record.transactionId}</p>
        <p className="text-sm">Property ID: {record.propertyId}</p>
        {property && <p className="text-sm">Owner: {property.ownerName}</p>}
        <p className="text-sm">Amount: ₹{record.amount}</p>
        <p className="text-sm">Method: {record.method}</p>
        <p className="text-sm">Date: {new Date(record.date).toLocaleString()}</p>
        <p className="text-sm">Financial Year: {record.financialYear}</p>
        <p className="text-sm">Status: Paid</p>
        <p className="text-xs text-[#A65E00] mt-2">Demo data · Simulated payment</p>
        <div className="flex gap-3 mt-4">
          <button onClick={() => window.print()} className="flex-1 min-h-12 rounded-xl bg-[#0F6E56] text-white hover:bg-[#085041]">
            Download PDF
          </button>
          <button onClick={() => navigate('/citizen/dashboard')} className="flex-1 min-h-12 rounded-xl border border-[#D3D1C7] hover:border-[#0F6E56]">
            Back
          </button>
        </div>
      </div>
    </div>
  )
}
