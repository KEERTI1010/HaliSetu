import { ClipboardList, Clock, CheckCircle2, Flag } from 'lucide-react'
import type { VisitSummary } from './mockEmployeeData'
import { useLanguage } from '../../context/LanguageContext.tsx'
import { employeeTranslations } from '../../locales/employeeTranslations'

export function SummaryCards({ summary }: { summary: VisitSummary }) {
  const { lang } = useLanguage()
  const t = employeeTranslations[lang]
  const cards = [
    { label: t.summaryCards.totalAssigned, value: summary.total, icon: ClipboardList, iconClass: 'text-[#0F6E56]' },
    { label: t.summaryCards.pendingVisits, value: summary.pending, icon: Clock, iconClass: 'text-[#A65E00]' },
    { label: t.summaryCards.completedVisits, value: summary.completed, icon: CheckCircle2, iconClass: 'text-[#0F6E56]' },
    { label: t.summaryCards.highPriorityVisits, value: summary.highPriority, icon: Flag, iconClass: 'text-red-600' },
  ]

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {cards.map(({ label, value, icon: Icon, iconClass }) => (
        <div key={label} className="rounded-2xl border border-[#D3D1C7] bg-white p-4">
          <Icon size={20} className={iconClass} aria-hidden="true" />
          <p className="mt-2 text-2xl font-bold">{value}</p>
          <p className="text-xs text-[#5F5E5A]">{label}</p>
        </div>
      ))}
    </div>
  )
}
