import { useNavigate } from 'react-router-dom'
import { mockProperties } from '../../features/citizen/mockProperties'
import { useLanguage } from '../../context/LanguageContext.tsx'
import { myPropertiesTranslations } from '../../locales/citizenPagesTranslations'

export function MyProperties() {
  const navigate = useNavigate()
  const { lang } = useLanguage()
  const t = myPropertiesTranslations[lang]
  const verifiedId = sessionStorage.getItem('verifiedPropertyId')
  if (!verifiedId) { navigate('/citizen/lookup'); return null }

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#2C2C2A] p-4">
      <div className="max-w-2xl mx-auto space-y-4">
        <h1 className="text-2xl font-semibold">{t.title}</h1>
        <ul className="space-y-2">
          {mockProperties.filter((p) => p.propertyId === verifiedId).map((p) => (
            <li key={p.propertyId} className="rounded-xl border border-[#D3D1C7] bg-white p-4">
              <p className="font-semibold">{p.propertyId}</p>
              <p className="text-sm text-[#5F5E5A]">{p.address}</p>
              <button onClick={() => { sessionStorage.setItem('verifiedPropertyId', p.propertyId); navigate('/citizen/dashboard') }} className="mt-2 min-h-12 rounded-xl bg-[#0F6E56] text-white px-4 hover:bg-[#085041]">
                {t.openDashboard}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
