import { useLanguage } from '../../context/LanguageContext.tsx'
import { employeeTranslations } from '../../locales/employeeTranslations'
import type { Priority, VisitStatus } from './mockEmployeeData'

const baseBadgeClass =
  'inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold'

const priorityStyles: Record<Priority, string> = {
  High: 'border-red-200 bg-red-50 text-red-700',
  Medium: 'border-amber-200 bg-amber-50 text-amber-800',
  Routine: 'border-[#D3D1C7] bg-[#F6F5F0] text-[#5F5E5A]',
}

const visitStatusStyles: Record<VisitStatus, string> = {
  Pending: 'border-amber-200 bg-amber-50 text-amber-800',
  'In Progress': 'border-[#BFE3D8] bg-[#E1F5EE] text-[#0F6E56]',
  Completed: 'border-[#0F6E56] bg-[#0F6E56] text-white',
}

export function PriorityBadge({ priority }: { priority: Priority }) {
  const { lang } = useLanguage()
  const t = employeeTranslations[lang]
  const label = priority === 'High' ? t.enums.priorityHigh : priority === 'Medium' ? t.enums.priorityMedium : t.enums.priorityRoutine
  return <span className={`${baseBadgeClass} ${priorityStyles[priority]}`}>{label}</span>
}

export function VisitStatusBadge({ status }: { status: VisitStatus }) {
  const { lang } = useLanguage()
  const t = employeeTranslations[lang]
  const label = status === 'Pending' ? t.enums.statusPending : status === 'In Progress' ? t.enums.statusInProgress : t.enums.statusCompleted
  return <span className={`${baseBadgeClass} ${visitStatusStyles[status]}`}>{label}</span>
}
