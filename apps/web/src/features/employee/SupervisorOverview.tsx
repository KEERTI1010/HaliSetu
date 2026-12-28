import { useState } from 'react'
import {
  getPropertyInfo,
  getVisitsForEmployee,
  summarizeVisits,
  type AssignedVisit,
  type Employee,
} from './mockEmployeeData'
import { SummaryCards } from './SummaryCards'
import { PriorityBadge, VisitStatusBadge } from './VisitBadges'
import { PropertyDetailPanel } from './PropertyDetailPanel'
import { useLanguage } from '../../context/LanguageContext.tsx'
import {
  employeeTranslations,
  translateName,
  translateRole,
  translateWard,
} from '../../locales/employeeTranslations'

interface SupervisorOverviewProps {
  employees: Employee[]
  visits: AssignedVisit[]
}

export function SupervisorOverview({ employees, visits }: SupervisorOverviewProps) {
  const { lang } = useLanguage()
  const t = employeeTranslations[lang]
  const [selectedVisitId, setSelectedVisitId] = useState<string | null>(null)

  const teamSummary = summarizeVisits(visits)
  const collectors = employees.filter((e) => e.role === 'Bill Collector')

  // Team assignments: property, ward, owning collector, priority and status.
  // Selecting a row opens the full property details for review.
  const assignmentRows = visits
    .map((visit) => ({
      visit,
      info: getPropertyInfo(visit.propertyId),
      collector: employees.find((e) => e.id === visit.collectorId),
    }))
    .filter((row) => row.info && row.collector)

  const selectedRow = assignmentRows.find((row) => row.visit.id === selectedVisitId)

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-semibold">{t.supervisor.overviewTitle}</h1>
        <p className="text-sm text-[#5F5E5A]">{t.supervisor.overviewSub}</p>
      </div>

      <SummaryCards summary={teamSummary} />

      <div className="rounded-2xl border border-[#D3D1C7] bg-[#FDF6E9] p-4 text-sm">
        <p className="font-semibold text-[#A65E00]">{t.supervisor.accessTitle}</p>
        <p className="mt-1 text-[#2C2C2A]">{t.supervisor.accessText}</p>
      </div>

      <section>
        <h2 className="font-semibold">{t.supervisor.collectorActivityTitle}</h2>
        <div className="mt-2 space-y-3">
          {collectors.map((collector) => {
            const stats = summarizeVisits(getVisitsForEmployee(collector.id))
            return (
              <div key={collector.id} className="rounded-2xl border border-[#D3D1C7] bg-white p-4">
                <p className="font-semibold">{translateName(collector.name, t)}</p>
                <p className="text-sm text-[#5F5E5A]">
                  {translateRole(collector.role, t)} · {translateWard(collector.assignedWard, t)}
                </p>
                <dl className="mt-3 grid grid-cols-4 gap-2 text-center">
                  <div>
                    <dd className="font-bold">{stats.total}</dd>
                    <dt className="text-xs text-[#5F5E5A]">{t.supervisor.statTotal}</dt>
                  </div>
                  <div>
                    <dd className="font-bold">{stats.pending}</dd>
                    <dt className="text-xs text-[#5F5E5A]">{t.supervisor.statPending}</dt>
                  </div>
                  <div>
                    <dd className="font-bold">{stats.completed}</dd>
                    <dt className="text-xs text-[#5F5E5A]">{t.supervisor.statCompleted}</dt>
                  </div>
                  <div>
                    <dd className="font-bold text-red-600">{stats.highPriority}</dd>
                    <dt className="text-xs text-[#5F5E5A]">{t.supervisor.statHighPriority}</dt>
                  </div>
                </dl>
              </div>
            )
          })}
        </div>
      </section>

      <section>
        <h2 className="font-semibold">{t.supervisor.assignmentsTitle}</h2>
        <div className="mt-2 space-y-3">
          {assignmentRows.map(({ visit, info, collector }) => (
            <button
              key={visit.id}
              type="button"
              onClick={() => setSelectedVisitId(visit.id)}
              aria-haspopup="dialog"
              className="w-full rounded-2xl border border-[#D3D1C7] bg-white p-4 text-left hover:border-[#0F6E56]"
            >
              <span className="flex flex-wrap items-start justify-between gap-2">
                <span>
                  <span className="block font-semibold">{info!.propertyId}</span>
                  <span className="block text-sm text-[#5F5E5A]">
                    {translateWard(info!.ward, t)} · {t.supervisor.assignedTo.replace('{collector}', translateName(collector!.name, t))}
                  </span>
                </span>
                <PriorityBadge priority={visit.priority} />
              </span>
              <span className="mt-2 block">
                <VisitStatusBadge status={visit.visitStatus} />
              </span>
            </button>
          ))}
        </div>
      </section>

      {selectedRow && (
        <PropertyDetailPanel
          visit={selectedRow.visit}
          property={selectedRow.info!}
          collectorName={selectedRow.collector!.name}
          canRecordVisit={false}
          onClose={() => setSelectedVisitId(null)}
        />
      )}
    </div>
  )
}
