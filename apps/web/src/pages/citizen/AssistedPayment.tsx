import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { mockProperties } from '../../features/citizen/mockProperties'
import { addAssisted, genId } from '../../lib/servicesStorage'

export function AssistedPayment() {
  const navigate = useNavigate()
  const verifiedId = sessionStorage.getItem('verifiedPropertyId')
  const property = mockProperties.find((p) => p.propertyId === verifiedId)
  const [reason, setReason] = useState('')
  const [submitted, setSubmitted] = useState<string | null>(null)

  if (!verifiedId || !property) { navigate('/citizen/lookup'); return null }

  const outstanding = property.assessedTax - property.paidAmount

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const id = genId('AST')
    addAssisted({ id, propertyId: property.propertyId, outstanding, reason, status: 'Requested', date: new Date().toISOString() })
    setSubmitted(id)
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#2C2C2A] p-4 flex items-center justify-center">
      <div className="w-full max-w-md rounded-2xl border border-[#D3D1C7] bg-white p-6 space-y-3">
        <h1 className="text-2xl font-semibold">Assisted Payment Request</h1>
        <p className="text-sm text-[#5F5E5A]">{property.propertyId}</p>
        <p className="text-sm">Outstanding: ₹{outstanding}</p>
        <form onSubmit={submit} className="space-y-3">
          <textarea value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Reason for assistance" required className="w-full rounded-xl border border-[#D3D1C7] px-3 py-2" />
          <button type="submit" className="w-full min-h-12 rounded-xl bg-[#0F6E56] text-white hover:bg-[#085041]">Request Assistance</button>
        </form>
        {submitted && <p className="text-sm text-[#0F6E56]">Request ID: {submitted} — Requested</p>}
        <p className="text-xs text-[#5F5E5A]">Demo data · Simulated payment. Tax is not marked paid.</p>
      </div>
    </div>
  )
}
