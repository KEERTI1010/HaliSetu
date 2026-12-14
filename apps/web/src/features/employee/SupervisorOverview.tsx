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

interface SupervisorOverviewProps {
  employees: Employee[]
  visits: AssignedVisit[]
}

export function SupervisorOverview({ employees, visits }: SupervisorOverviewProps) {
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
        <h1 className="text-xl font-semibold">Team overview — today</h1>
        <p className="text-sm text-[#5F5E5A]">
          Supervisor view · Demo data · Fictional records
        </p>
      </div>

      <SummaryCards summary={teamSummary} />

      <div className="rounded-2xl border border-[#D3D1C7] bg-[#FDF6E9] p-4 text-sm">
        <p className="font-semibold text-[#A65E00]">Supervisor access (demo)</p>
        <p className="mt-1 text-[#2C2C2A]">
          Manjunath R. heads the Bill Collector team and can open full details for every
          team-assigned property below. Supervisors cannot modify tax assessments or payment
          records, and visit outcomes are recorded by the assigned Bill Collector. Front-end demo
          authorization only — not production security. Select any assignment to open its full
          details.
        </p>
      </div>

      <section>
        <h2 className="font-semibold">Collector activity</h2>
        <div className="mt-2 space-y-3">
          {collectors.map((collector) => {
            const stats = summarizeVisits(getVisitsForEmployee(collector.id))
            return (
              <div key={collector.id} className="rounded-2xl border border-[#D3D1C7] bg-white p-4">
                <p className="font-semibold">{collector.name}</p>
                <p className="text-sm text-[#5F5E5A]">
                  {collector.role} · {collector.assignedWard}
                </p>
                <dl className="mt-3 grid grid-cols-4 gap-2 text-center">
                  <div>
                    <dd className="font-bold">{stats.total}</dd>
                    <dt className="text-xs text-[#5F5E5A]">Assigned</dt>
                  </div>
                  <div>
                    <dd className="font-bold">{stats.pending}</dd>
                    <dt className="text-xs text-[#5F5E5A]">Pending</dt>
                  </div>
                  <div>
                    <dd className="font-bold">{stats.completed}</dd>
                    <dt className="text-xs text-[#5F5E5A]">Completed</dt>
                  </div>
                  <div>
                    <dd className="font-bold text-red-600">{stats.highPriority}</dd>
                    <dt className="text-xs text-[#5F5E5A]">High priority</dt>
                  </div>
                </dl>
              </div>
            )
          })}
        </div>
      </section>

      <section>
        <h2 className="font-semibold">Today&apos;s assignments</h2>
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
                    {info!.ward} · Assigned to {collector!.name}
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
