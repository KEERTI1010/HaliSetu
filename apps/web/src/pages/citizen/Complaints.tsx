import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { genId } from '../../lib/servicesStorage'

export function Complaints() {
  const navigate = useNavigate()
  const verifiedId = sessionStorage.getItem('verifiedPropertyId')
  const [category, setCategory] = useState('General')
  const [subject, setSubject] = useState('')
  const [description, setDescription] = useState('')
  const [list, setList] = useState(() => JSON.parse(localStorage.getItem('hs_complaints') || '[]'))

  if (!verifiedId) { navigate('/citizen/lookup'); return null }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const id = genId('COMP')
    const c = { id, category, subject, description, status: 'Submitted', date: new Date().toISOString() }
    const a = JSON.parse(localStorage.getItem('hs_complaints') || '[]')
    a.push(c); localStorage.setItem('hs_complaints', JSON.stringify(a))
    setList(a); setSubject(''); setDescription('')
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#2C2C2A] p-4">
      <div className="max-w-2xl mx-auto space-y-6">
        <h1 className="text-2xl font-semibold">Complaints</h1>
        <form onSubmit={submit} className="rounded-2xl border border-[#D3D1C7] bg-white p-5 space-y-3">
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full min-h-12 rounded-xl border border-[#D3D1C7] px-3">
            <option>General</option>
            <option>Property</option>
            <option>Payment</option>
            <option>Other</option>
          </select>
          <input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Subject" required className="w-full min-h-12 rounded-xl border border-[#D3D1C7] px-3" />
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" required className="w-full rounded-xl border border-[#D3D1C7] px-3 py-2" />
          <button type="submit" className="w-full min-h-12 rounded-xl bg-[#0F6E56] text-white hover:bg-[#085041]">Register Complaint</button>
        </form>
        <div className="rounded-2xl border border-[#D3D1C7] bg-white p-5">
          <h2 className="font-semibold">Submitted Complaints</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {list.map((c: { id: string; subject: string; status: string }) => (
              <li key={c.id} className="border-b border-[#D3D1C7] pb-2">
                {c.id} · {c.subject} · {c.status}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
