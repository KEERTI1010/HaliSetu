import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { mockProperties } from '../../features/citizen/mockProperties'
import { addPayment, genTransactionId, totalPaidAmount } from '../../lib/payments'
import { useLanguage } from '../../context/LanguageContext.tsx'
import { paymentReviewTranslations } from '../../locales/citizenPagesTranslations'

export function PaymentReview() {
  const navigate = useNavigate()
  const { lang } = useLanguage()
  const t = paymentReviewTranslations[lang]
  const verifiedId = sessionStorage.getItem('verifiedPropertyId')
  const property = mockProperties.find((p) => p.propertyId === verifiedId)
  const [method, setMethod] = useState('Demo UPI')
  const [submitting, setSubmitting] = useState(false)

  if (!verifiedId || !property) {
    navigate('/citizen/lookup')
    return null
  }

  const paid = totalPaidAmount(property.propertyId, property.paidAmount)
  const fullyPaid = paid >= property.assessedTax
  const payable = Math.max(0, property.assessedTax - paid)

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
        <h1 className="text-2xl font-semibold">{t.title}</h1>
        <p className="text-sm text-[#5F5E5A]">{property.propertyId} · {property.village}</p>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between"><span>{t.totalAssessed}</span><span>₹{property.assessedTax}</span></div>
          <div className="flex justify-between"><span>{t.previouslyPaid}</span><span>₹{paid}</span></div>
          <div className="flex justify-between font-semibold"><span>{t.payable}</span><span>₹{payable}</span></div>
        </div>
        <p className="text-sm">
          {fullyPaid
            ? t.statusFullyPaid
            : paid > 0
              ? t.statusPartiallyPaid
              : t.statusUnpaid}
        </p>
        <div className="space-y-2">
          <label className="block text-sm">{t.paymentMethod}</label>
          <select value={method} onChange={(e) => setMethod(e.target.value)} className="w-full min-h-12 rounded-xl border border-[#D3D1C7] px-3">
            <option value="Demo UPI">{t.methodDemoUpi}</option>
            <option value="Demo Card">{t.methodDemoCard}</option>
          </select>
        </div>
        <p className="text-xs text-[#A65E00] font-medium">{t.demoNote}</p>
        {!fullyPaid && (
          <button onClick={confirm} disabled={submitting || payable <= 0} className="w-full min-h-12 rounded-xl bg-[#0F6E56] text-white hover:bg-[#085041] disabled:opacity-50">
            {submitting ? t.processing : t.confirm}
          </button>
        )}
      </div>
    </div>
  )
}
