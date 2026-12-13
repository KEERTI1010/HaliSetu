import {
  getPropertyInfo,
  getVisitsForEmployee,
  summarizeVisits,
  type AssignedVisit,
  type Employee,
} from './mockEmployeeData'
import { SummaryCards } from './SummaryCards'
import { PriorityBadge, VisitStatusBadge } from './VisitBadges'

interface SupervisorOverviewProps {
  employees: Employee[]
  visits: AssignedVisit[]
}

export function SupervisorOverview({ employees, visits }: SupervisorOverviewProps) {
  const teamSummary = summarizeVisits(visits)
  const collectors = employees.filter((e) => e.role === 'Bill Collector')

  // Assignment overview only: property ID, ward, collector, priority and
  // status. Owner and tax details stay with the assigned Bill Collector.
  const assignmentRows = visits
    .map((visit) => ({
      visit,
      info: getPropertyInfo(visit.propertyId),
      collector: employees.find((e) => e.id === visit.collectorId),
    }))
    .filter((row) => row.info && row.collector)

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
        <p className="font-semibold text-[#A65E00]">Demo access boundary</p>
        <p className="mt-1 text-[#2C2C2A]">
          Supervisors see team activity and assignment status here. Owner and tax details are
          visible only to the assigned Bill Collector. This is an illustrative front-end demo
          restriction — it is not real security or authentication.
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
            <div
              key={visit.id}
              className="rounded-2xl border border-[#D3D1C7] bg-white p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="font-semibold">{info!.propertyId}</p>
                  <p className="text-sm text-[#5F5E5A]">
                    {info!.ward} · Assigned to {collector!.name}
                  </p>
                </div>
                <PriorityBadge priority={visit.priority} />
              </div>
              <div className="mt-2">
                <VisitStatusBadge status={visit.visitStatus} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
