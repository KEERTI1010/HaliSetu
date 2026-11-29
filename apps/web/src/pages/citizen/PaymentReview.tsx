import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { mockProperties } from '../../features/citizen/mockProperties'
import { addPayment, genTransactionId } from '../../lib/payments'

export function PaymentReview() {
  const navigate = useNavigate()
  const verifiedId = sessionStorage.getItem('verifiedPropertyId')
  const property = mockProperties.find((p) => p.propertyId === verifiedId)
  const [method, setMethod] = useState('Demo UPI')
  const [submitting, setSubmitting] = useState(false)

  if (!verifiedId || !property) {
    navigate('/citizen/lookup')
    return null
  }

  const outstanding = property.assessedTax - property.paidAmount
  const payable = Math.max(0, outstanding)

  const confirm = () => {
    if (submitting || payable <= 0) return
    setSubmitting(true)
    const record = {
      transactionId: genTransactionId(),
      propertyId: property.propertyId,
      amount: payable,
      method,
      date: new Date().toISOString(),
      financialYear: '2026-27',
    }
    addPayment(record)
    sessionStorage.setItem('lastTransactionId', record.transactionId)
    navigate('/citizen/payment/success')
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#2C2C2A] p-4 flex items-center justify-center">
      <div className="w-full max-w-md rounded-2xl border border-[#D3D1C7] bg-white p-6 space-y-4">
        <h1 className="text-2xl font-semibold">Payment Review</h1>
        <p className="text-sm text-[#5F5E5A]">{property.propertyId} · {property.village}</p>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between"><span>Total Assessed</span><span>₹{property.assessedTax}</span></div>
          <div className="flex justify-between"><span>Previously Paid</span><span>₹{property.paidAmount}</span></div>
          <div className="flex justify-between font-semibold"><span>Payable</span><span>₹{payable}</span></div>
        </div>
        <div className="space-y-2">
          <label className="block text-sm">Payment Method</label>
          <select value={method} onChange={(e) => setMethod(e.target.value)} className="w-full min-h-12 rounded-xl border border-[#D3D1C7] px-3">
            <option>Demo UPI</option>
            <option>Demo Card</option>
          </select>
        </div>
        <p className="text-xs text-[#A65E00] font-medium">Demo data · Simulated payment. No real money transferred.</p>
        <button onClick={confirm} disabled={submitting || payable <= 0} className="w-full min-h-12 rounded-xl bg-[#0F6E56] text-white hover:bg-[#085041] disabled:opacity-50">
          {submitting ? 'Processing...' : 'Confirm Payment'}
        </button>
      </div>
    </div>
  )
}
