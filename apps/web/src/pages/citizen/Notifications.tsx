import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getNotifications, markRead, markAllRead } from '../../lib/servicesStorage'
import { useLanguage } from '../../context/LanguageContext.tsx'
import { notificationsTranslations } from '../../locales/citizenPagesTranslations'

export function Notifications() {
  const navigate = useNavigate()
  const { lang } = useLanguage()
  const t = notificationsTranslations[lang]
  const verifiedId = sessionStorage.getItem('verifiedPropertyId')
  const [items, setItems] = useState(getNotifications())

  if (!verifiedId) { navigate('/citizen/lookup'); return null }

  const refresh = () => setItems(getNotifications())

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#2C2C2A] p-4">
      <div className="max-w-2xl mx-auto space-y-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-semibold">{t.title}</h1>
          <button onClick={() => { markAllRead(); refresh() }} className="text-sm text-[#0F6E56]">{t.markAllRead}</button>
        </div>
        <ul className="space-y-2">
          {items.length === 0 && <li className="text-sm text-[#5F5E5A]">{t.noNotifications}</li>}
          {items.map((n: { id: string; message: string; read: boolean }) => (
            <li key={n.id} className={`rounded-xl border border-[#D3D1C7] bg-white p-3 text-sm ${n.read ? 'opacity-60' : ''}`}>
              <div className="flex justify-between">
                <span>{n.message}</span>
                {!n.read && <button onClick={() => { markRead(n.id); refresh() }} className="text-[#0F6E56]">{t.markAsRead}</button>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
