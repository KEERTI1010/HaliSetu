import { NavLink } from 'react-router-dom'
import { CalendarCheck, ClipboardList, MoreHorizontal, ScanLine } from 'lucide-react'

const links = [
  { to: '/employee', label: 'Today', icon: CalendarCheck, end: true },
  { to: '/employee/scan', label: 'Scan', icon: ScanLine, end: false },
  { to: '/employee/visits', label: 'Visits', icon: ClipboardList, end: false },
  { to: '/employee/more', label: 'More', icon: MoreHorizontal, end: false },
]

export function EmployeeBottomNav() {
  return (
    <nav
      aria-label="Employee"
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
