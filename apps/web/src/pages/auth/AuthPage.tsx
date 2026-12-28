import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Home } from 'lucide-react'
import { translations, langLabels, type Lang } from '../../locales/translations'
import { useLanguage } from '../../context/LanguageContext.tsx'

type Portal = 'citizen' | 'employee' | 'admin'
type EmployeeRole = 'billCollector' | 'supervisor'

export function AuthPage() {
  const { lang, setLang } = useLanguage()
  const t = translations[lang]
  const navigate = useNavigate()
  const [portal, setPortal] = useState<Portal | null>(null)
  const [employeeRole, setEmployeeRole] = useState<EmployeeRole | null>(null)

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#2C2C2A]">
      <header className="sticky top-0 z-20 border-b border-[#D3D1C7] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2 font-semibold text-[#0F6E56]">
            <Home size={22} aria-hidden="true" />
            <span>HalliSetu</span>
          </div>
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value as Lang)}
            aria-label="Language"
            className="min-h-12 rounded-full border border-[#D3D1C7] bg-white px-3 py-2 text-sm"
          >
            {(Object.keys(langLabels) as Lang[]).map((l) => (
              <option key={l} value={l}>
                {langLabels[l]}
              </option>
            ))}
          </select>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 py-16">
        <h1 className="text-2xl font-semibold">{t.demoAccessTitle}</h1>
        <p className="mt-2 text-sm text-[#5F5E5A]">{t.demoAccessNote}</p>

        {!portal && (
          <div className="mt-8">
            <label htmlFor="demo-portal" className="block text-sm font-medium text-[#2C2C2A]">
              {t.demoAccessPrompt}
            </label>
            <select
              id="demo-portal"
              value=""
              onChange={(e) => setPortal(e.target.value as Portal)}
              className="mt-2 min-h-12 w-full rounded-xl border border-[#D3D1C7] bg-white px-3 py-2 text-sm"
            >
              <option value="">Select…</option>
              <option value="citizen">{t.accessCitizen}</option>
              <option value="employee">{t.accessEmployee}</option>
              <option value="admin">{t.accessAdmin}</option>
            </select>
          </div>
        )}

        {portal === 'citizen' && (
          <div className="mt-8">
            <p className="text-sm text-[#5F5E5A]">{t.accessCitizen}</p>
            <button
              type="button"
              onClick={() => navigate('/citizen/lookup')}
              className="mt-4 min-h-12 rounded-full bg-[#0F6E56] px-4 py-2 text-sm font-medium text-white hover:bg-[#085041]"
            >
              {t.continue}
            </button>
          </div>
        )}

        {portal === 'employee' && (
          <div className="mt-8">
            <label htmlFor="demo-employee-role" className="block text-sm font-medium text-[#2C2C2A]">
              {t.selectRole}
            </label>
            <select
              id="demo-employee-role"
              value={employeeRole ?? ''}
              onChange={(e) => setEmployeeRole(e.target.value as EmployeeRole)}
              className="mt-2 min-h-12 w-full rounded-xl border border-[#D3D1C7] bg-white px-3 py-2 text-sm"
            >
              <option value="">Select…</option>
              <option value="billCollector">{t.billCollector}</option>
              <option value="supervisor">{t.supervisor}</option>
            </select>
            {employeeRole && (
              <button
                type="button"
                onClick={() =>
                  navigate(
                    employeeRole === 'billCollector'
                      ? '/employee?employeeId=EMP-001'
                      : '/employee?employeeId=EMP-003',
                  )
                }
                className="mt-4 min-h-12 rounded-full bg-[#0F6E56] px-4 py-2 text-sm font-medium text-white hover:bg-[#085041]"
              >
                {t.continue}
              </button>
            )}
          </div>
        )}

        {portal === 'admin' && (
          <div className="mt-8">
            <p className="text-sm text-[#5F5E5A]">{t.accessAdmin}</p>
            <button
              type="button"
              onClick={() => navigate('/admin')}
              className="mt-4 min-h-12 rounded-full bg-[#0F6E56] px-4 py-2 text-sm font-medium text-white hover:bg-[#085041]"
            >
              {t.continue}
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={() => navigate('/')}
          className="mt-8 min-h-12 rounded-full border border-[#D3D1C7] bg-white px-4 py-2 text-sm font-medium hover:border-[#0F6E56]"
        >
          {t.backToHome}
        </button>
      </main>
    </div>
  )
}
