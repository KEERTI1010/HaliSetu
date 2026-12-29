import { NavLink, useSearchParams } from 'react-router-dom'
import { CalendarCheck, ClipboardList, MoreHorizontal, ScanLine } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext.tsx'
import { employeeTranslations } from '../../locales/employeeTranslations'

export function EmployeeBottomNav() {
  const { lang } = useLanguage()
  const t = employeeTranslations[lang]
  const [searchParams] = useSearchParams()
  const employeeId = searchParams.get('employeeId')
  const withEmployeeId = (path: string) => {
    if (!employeeId) return path
    return `${path}?employeeId=${encodeURIComponent(employeeId)}`
  }
  const links = [
    { to: withEmployeeId('/employee'), label: t.nav.today, icon: CalendarCheck, end: true },
    { to: withEmployeeId('/employee/scan'), label: t.nav.scan, icon: ScanLine, end: false },
    { to: withEmployeeId('/employee/visits'), label: t.nav.visits, icon: ClipboardList, end: false },
    { to: withEmployeeId('/employee/more'), label: t.nav.more, icon: MoreHorizontal, end: false },
  ]

  return (
    <nav
      aria-label={t.nav.ariaLabel}
      className="fixed inset-x-0 bottom-0 z-30 border-t border-[#D3D1C7] bg-white pb-[env(safe-area-inset-bottom)]"
    >
      <div className="mx-auto flex max-w-3xl">
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex min-h-14 flex-1 flex-col items-center justify-center gap-1 py-2 text-xs font-medium ${
                isActive ? 'text-[#0F6E56]' : 'text-[#5F5E5A]'
              }`
            }
          >
            <Icon size={22} aria-hidden="true" />
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
