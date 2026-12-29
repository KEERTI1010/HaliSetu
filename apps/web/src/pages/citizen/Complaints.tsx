import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { addComplaint, getComplaints, genId } from '../../lib/servicesStorage'
import { useLanguage } from '../../context/LanguageContext.tsx'
import { complaintsTranslations } from '../../locales/citizenPagesTranslations'

export function Complaints() {
  const navigate = useNavigate()
  const { lang } = useLanguage()
  const t = complaintsTranslations[lang]
  const verifiedId = sessionStorage.getItem('verifiedPropertyId')
  const [category, setCategory] = useState('General')
  const [subject, setSubject] = useState('')
  const [description, setDescription] = useState('')
  const [list, setList] = useState(() => getComplaints())
  const [submitted, setSubmitted] = useState<string | null>(null)

  if (!verifiedId) { navigate('/citizen/lookup'); return null }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (submitted) return
    const id = genId('COMP')
    const c = { id, propertyId: verifiedId || '', category, subject, description, status: 'Submitted', date: new Date().toISOString() }
    addComplaint(c)
    setList(getComplaints())
    setSubmitted(id)
    setSubject('')
    setDescription('')
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#2C2C2A] p-4">
      <div className="max-w-2xl mx-auto space-y-6">
        <h1 className="text-2xl font-semibold">{t.title}</h1>
        <form onSubmit={submit} className="rounded-2xl border border-[#D3D1C7] bg-white p-5 space-y-3">
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full min-h-12 rounded-xl border border-[#D3D1C7] px-3">
            <option value="General">{t.categoryGeneral}</option>
            <option value="Property">{t.categoryProperty}</option>
            <option value="Payment">{t.categoryPayment}</option>
            <option value="Other">{t.categoryOther}</option>
          </select>
          <input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder={t.subject} required className="w-full min-h-12 rounded-xl border border-[#D3D1C7] px-3" />
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder={t.description} required className="w-full rounded-xl border border-[#D3D1C7] px-3 py-2" />
          <button type="submit" disabled={submitted !== null} className="w-full min-h-12 rounded-xl bg-[#0F6E56] text-white hover:bg-[#085041] disabled:opacity-50">
            {t.register}
          </button>
        </form>
        {submitted && <p className="text-sm text-[#0F6E56]">{t.requestIdLabel}: {submitted} — {t.statusSubmitted}</p>}
        <div className="rounded-2xl border border-[#D3D1C7] bg-white p-5">
          <h2 className="font-semibold">{t.submittedComplaints}</h2>
          {list.length === 0 ? (
            <p className="mt-2 text-sm text-[#5F5E5A]">{t.noComplaints}</p>
          ) : (
            <ul className="mt-3 space-y-2 text-sm">
              {list.map((c: { id: string; propertyId: string; subject: string; status: string }) => (
                <li key={c.id} className="border-b border-[#D3D1C7] pb-2">
                  {c.id}{c.propertyId ? ` · ${c.propertyId}` : ''} · {c.subject} · {c.status === 'Submitted' ? t.statusSubmitted : c.status}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
