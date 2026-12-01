import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { mockProperties } from '../../features/citizen/mockProperties'
import { addCorrection, genId } from '../../lib/servicesStorage'

export function CorrectionRequest() {
  const navigate = useNavigate()
  const verifiedId = sessionStorage.getItem('verifiedPropertyId')
  const [propertyId, setPropertyId] = useState(verifiedId || '')
  const [category, setCategory] = useState('Owner details')
  const [change, setChange] = useState('')
  const [reason, setReason] = useState('')
  const [submitted, setSubmitted] = useState<string | null>(null)

  if (!verifiedId) { navigate('/citizen/lookup'); return null }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const id = genId('CORR')
    addCorrection({ id, propertyId, category, requestedChange: change, reason, status: 'Pending Review', date: new Date().toISOString() })
    setSubmitted(id)
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#2C2C2A] p-4 flex items-center justify-center">
      <div className="w-full max-w-md rounded-2xl border border-[#D3D1C7] bg-white p-6 space-y-3">
        <h1 className="text-2xl font-semibold">Property Correction Request</h1>
        <form onSubmit={submit} className="space-y-3">
          <select value={propertyId} onChange={(e) => setPropertyId(e.target.value)} className="w-full min-h-12 rounded-xl border border-[#D3D1C7] px-3">
            {mockProperties.map((p) => <option key={p.propertyId} value={p.propertyId}>{p.propertyId}</option>)}
          </select>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full min-h-12 rounded-xl border border-[#D3D1C7] px-3">
            <option>Owner details</option>
            <option>Address</option>
            <option>Property type</option>
            <option>Area</option>
            <option>Other</option>
          </select>
          <textarea value={change} onChange={(e) => setChange(e.target.value)} placeholder="Requested correction" required className="w-full rounded-xl border border-[#D3D1C7] px-3 py-2" />
          <textarea value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Reason" required className="w-full rounded-xl border border-[#D3D1C7] px-3 py-2" />
          <button type="submit" className="w-full min-h-12 rounded-xl bg-[#0F6E56] text-white hover:bg-[#085041]">Submit Request</button>
        </form>
        {submitted && <p className="text-sm text-[#0F6E56]">Request ID: {submitted} — Pending Review</p>}
      </div>
    </div>
  )
}
