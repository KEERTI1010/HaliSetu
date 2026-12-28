import { useEffect, useRef, useState } from 'react'
import { Home, User, X } from 'lucide-react'
import type { Employee } from './mockEmployeeData'
import { useLanguage } from '../../context/LanguageContext.tsx'
import { langLabels } from '../../locales/translations'
import type { Lang } from '../../locales/translations'
import {
  employeeTranslations,
  translateName,
  translateRole,
  translateWard,
} from '../../locales/employeeTranslations'

interface EmployeeHeaderProps {
  employee: Employee
  employees: Employee[]
  onSelectEmployee: (employeeId: string) => void
}

export function EmployeeHeader({ employee, employees, onSelectEmployee }: EmployeeHeaderProps) {
  const { lang, setLang } = useLanguage()
  const t = employeeTranslations[lang]
  const [profileOpen, setProfileOpen] = useState(false)
  const profileRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!profileOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setProfileOpen(false)
    }
    const onMouseDown = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onMouseDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onMouseDown)
    }
  }, [profileOpen])

  return (
    <header className="border-b border-[#D3D1C7] bg-white">
      <div className="mx-auto max-w-3xl px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[#0F6E56]">
            <Home size={22} aria-hidden="true" />
            <span className="text-lg font-semibold">HalliSetu</span>
            <span className="rounded-full bg-[#E1F5EE] px-2 py-0.5 text-xs font-medium text-[#0F6E56]">
              {t.header.employeeBadge}
            </span>
          </div>

          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => setProfileOpen((v) => !v)}
              aria-expanded={profileOpen}
              aria-haspopup="true"
              aria-label={t.header.profileAriaLabel}
              className="flex min-h-12 min-w-12 items-center justify-center rounded-full border border-[#D3D1C7] text-[#0F6E56]"
            >
              <User size={22} aria-hidden="true" />
            </button>

            {profileOpen && (
              <div
                role="region"
                aria-label={t.header.profileAriaLabel}
                className="absolute right-0 top-full z-40 mt-2 w-72 rounded-2xl border border-[#D3D1C7] bg-white p-4 shadow-lg"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold">{translateName(employee.name, t)}</p>
                    <p className="text-sm text-[#5F5E5A]">{translateRole(employee.role, t)}</p>
                    <p className="text-sm text-[#5F5E5A]">{t.header.assignedLine.replace('{ward}', translateWard(employee.assignedWard, t))}</p>
                    <p className="mt-1 text-xs text-[#5F5E5A]">{t.header.employeeIdLine.replace('{id}', employee.id)}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setProfileOpen(false)}
                    aria-label={t.header.closeProfileAriaLabel}
                    className="flex min-h-12 min-w-12 shrink-0 items-center justify-center rounded-full text-[#5F5E5A]"
                  >
                    <X size={20} aria-hidden="true" />
                  </button>
                </div>
                <p className="mt-3 border-t border-[#D3D1C7] pt-3 text-xs text-[#5F5E5A]">
                  {t.header.demoProfileNote}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-medium">
              {translateName(employee.name, t)} <span className="text-[#5F5E5A]">· {translateRole(employee.role, t)}</span>
            </p>
            <p className="text-xs text-[#5F5E5A]">{t.header.assignedWardLine.replace('{ward}', translateWard(employee.assignedWard, t))}</p>
          </div>
          <div>
            <label
              htmlFor="employee-lang-select"
              className="block text-xs font-medium text-[#5F5E5A]"
            >
              {t.header.languageLabel}
            </label>
            <select
              id="employee-lang-select"
              value={lang}
              onChange={(e) => setLang(e.target.value as Lang)}
              className="mt-1 min-h-12 rounded-xl border border-[#D3D1C7] bg-white px-3 text-sm"
            >
              {(Object.keys(langLabels) as Lang[]).map((l) => (
                <option key={l} value={l}>
                  {langLabels[l]}
                </option>
              ))}
            </select>
            <label
              htmlFor="employee-role-select"
              className="mt-2 block text-xs font-medium text-[#5F5E5A]"
            >
              {t.header.viewAsLabel}
            </label>
            <select
              id="employee-role-select"
              value={employee.id}
              onChange={(e) => {
                onSelectEmployee(e.target.value)
                setProfileOpen(false)
              }}
              className="mt-1 min-h-12 rounded-xl border border-[#D3D1C7] bg-white px-3 text-sm"
            >
              {employees.map((emp) => (
                <option key={emp.id} value={emp.id}>
                  {translateName(emp.name, t)} — {translateRole(emp.role, t)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </header>
  )
}
