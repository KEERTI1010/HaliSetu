import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { mockProperties } from '../../features/citizen/mockProperties'
import { addCorrection, genId } from '../../lib/servicesStorage'
import { useLanguage } from '../../context/LanguageContext.tsx'
import { correctionTranslations } from '../../locales/citizenPageTranslations'

export function CorrectionRequest() {
  const navigate = useNavigate()
  const { lang } = useLanguage()
  const t = correctionTranslations[lang]
  const verifiedId = sessionStorage.getItem('verifiedPropertyId')
  const [propertyId, setPropertyId] = useState(verifiedId || '')
  const [category, setCategory] = useState('Owner details')
  const [change, setChange] = useState('')
  const [reason, setReason] = useState('')
  const [submitted, setSubmitted] = useState<string | null>(null)

  if (!verifiedId) { navigate('/citizen/lookup'); return null }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (submitted) return
    const id = genId('CORR')
    addCorrection({ id, propertyId, category, requestedChange: change, reason, status: 'Pending Review', date: new Date().toISOString() })
    setSubmitted(id)
  }

  const categoryOptions = [
    { value: 'Owner details', label: t.categories.owner },
    { value: 'Address', label: t.categories.address },
    { value: 'Property type', label: t.categories.propertyType },
    { value: 'Area', label: t.categories.area },
    { value: 'Other', label: t.categories.other },
  ]

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#2C2C2A] p-4 flex items-center justify-center">
      <div className="w-full max-w-md rounded-2xl border border-[#D3D1C7] bg-white p-6 space-y-3">
        <h1 className="text-2xl font-semibold">{t.title}</h1>
        <form onSubmit={submit} className="space-y-3">
          <div>
            <label htmlFor="correction-property" className="mb-1 block text-xs font-medium text-[#5F5E5A]">
              {t.propertyLabel}
            </label>
            <select id="correction-property" value={propertyId} onChange={(e) => { setPropertyId(e.target.value); sessionStorage.setItem('verifiedPropertyId', e.target.value) }} className="w-full min-h-12 rounded-xl border border-[#D3D1C7] px-3">
              {mockProperties.map((p) => <option key={p.propertyId} value={p.propertyId}>{p.propertyId}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="correction-category" className="mb-1 block text-xs font-medium text-[#5F5E5A]">
              {t.categoryLabel}
            </label>
            <select id="correction-category" value={category} onChange={(e) => setCategory(e.target.value)} className="w-full min-h-12 rounded-xl border border-[#D3D1C7] px-3">
              {categoryOptions.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="correction-change" className="mb-1 block text-xs font-medium text-[#5F5E5A]">
              {t.changeLabel}
            </label>
            <textarea id="correction-change" value={change} onChange={(e) => setChange(e.target.value)} placeholder={t.changePlaceholder} required className="w-full rounded-xl border border-[#D3D1C7] px-3 py-2" />
          </div>
          <div>
            <label htmlFor="correction-reason" className="mb-1 block text-xs font-medium text-[#5F5E5A]">
              {t.reasonLabel}
            </label>
            <textarea id="correction-reason" value={reason} onChange={(e) => setReason(e.target.value)} placeholder={t.reasonPlaceholder} required className="w-full rounded-xl border border-[#D3D1C7] px-3 py-2" />
          </div>
          <button type="submit" disabled={submitted !== null} className="w-full min-h-12 rounded-xl bg-[#0F6E56] text-white hover:bg-[#085041] disabled:opacity-50">{t.submit}</button>
        </form>
        {submitted && <p className="text-sm text-[#0F6E56]">{t.requestIdLabel}: {submitted} — {t.successStatus}</p>}
      </div>
    </div>
  )
}
