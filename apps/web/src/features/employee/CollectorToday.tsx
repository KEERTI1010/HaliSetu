import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import {
  getPropertyInfo,
  getVisitsForEmployee,
  summarizeVisits,
  type Employee,
  type Priority,
  type VisitStatus,
} from './mockEmployeeData'
import { SummaryCards } from './SummaryCards'
import { PropertyCard } from './PropertyCard'
import { PropertyDetailPanel } from './PropertyDetailPanel'
import { useLanguage } from '../../context/LanguageContext.tsx'
import {
  employeeTranslations,
  translateName,
  translateWard,
} from '../../locales/employeeTranslations'

type PriorityFilter = 'All' | Priority
type StatusFilter = 'All' | VisitStatus

export function CollectorToday({ employee }: { employee: Employee }) {
  const { lang } = useLanguage()
  const t = employeeTranslations[lang]
  const [searchQuery, setSearchQuery] = useState('')
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>('All')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All')
  const [selectedVisitId, setSelectedVisitId] = useState<string | null>(null)

  const myVisits = useMemo(() => getVisitsForEmployee(employee.id), [employee.id])
  const summary = useMemo(() => summarizeVisits(myVisits), [myVisits])

  const filteredVisits = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return myVisits.filter((visit) => {
      if (priorityFilter !== 'All' && visit.priority !== priorityFilter) return false
      if (statusFilter !== 'All' && visit.visitStatus !== statusFilter) return false
      if (!query) return true
      const info = getPropertyInfo(visit.propertyId)
      if (!info) return false
      return (
        info.propertyId.toLowerCase().includes(query) ||
        info.ownerName.toLowerCase().includes(query) ||
        info.ward.toLowerCase().includes(query) ||
        info.address.toLowerCase().includes(query)
      )
    })
  }, [myVisits, searchQuery, priorityFilter, statusFilter])

  const selectedVisit = myVisits.find((v) => v.id === selectedVisitId) ?? null
  const selectedProperty = selectedVisit ? getPropertyInfo(selectedVisit.propertyId) : null

  const clearFilters = () => {
    setSearchQuery('')
    setPriorityFilter('All')
    setStatusFilter('All')
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-semibold">{t.collector.todayTitle}</h1>
        <p className="text-sm text-[#5F5E5A]">
          {t.collector.todaySub
            .replace('{name}', translateName(employee.name, t))
            .replace('{ward}', translateWard(employee.assignedWard, t))}
        </p>
      </div>

      <SummaryCards summary={summary} />

      <section className="space-y-3 rounded-2xl border border-[#D3D1C7] bg-white p-4">
        <div>
          <label htmlFor="employee-search" className="block text-xs font-medium text-[#5F5E5A]">
            {t.collector.searchLabel}
          </label>
          <div className="relative mt-1">
            <Search
              size={18}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#5F5E5A]"
              aria-hidden="true"
            />
            <input
              id="employee-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.collector.searchPlaceholder}
              className="min-h-12 w-full rounded-xl border border-[#D3D1C7] bg-white py-2 pl-10 pr-3"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label
              htmlFor="employee-priority-filter"
              className="block text-xs font-medium text-[#5F5E5A]"
            >
              {t.collector.priorityLabel}
            </label>
            <select
              id="employee-priority-filter"
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value as PriorityFilter)}
              className="mt-1 min-h-12 w-full rounded-xl border border-[#D3D1C7] bg-white px-3"
            >
              <option value="All">{t.collector.allPriorities}</option>
              <option value="High">{t.enums.priorityHigh}</option>
              <option value="Medium">{t.enums.priorityMedium}</option>
              <option value="Routine">{t.enums.priorityRoutine}</option>
            </select>
          </div>
          <div>
            <label
              htmlFor="employee-status-filter"
              className="block text-xs font-medium text-[#5F5E5A]"
            >
              {t.collector.visitStatusLabel}
            </label>
            <select
              id="employee-status-filter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
              className="mt-1 min-h-12 w-full rounded-xl border border-[#D3D1C7] bg-white px-3"
            >
              <option value="All">{t.collector.allStatuses}</option>
              <option value="Pending">{t.enums.statusPending}</option>
              <option value="In Progress">{t.enums.statusInProgress}</option>
              <option value="Completed">{t.enums.statusCompleted}</option>
            </select>
          </div>
        </div>
      </section>

      <p aria-live="polite" className="text-sm text-[#5F5E5A]">
        {t.collector.showingCount.replace('{count}', String(filteredVisits.length)).replace('{total}', String(myVisits.length))}
      </p>

      {filteredVisits.length === 0 ? (
        <div className="rounded-2xl border border-[#D3D1C7] bg-white p-6 text-center">
          <p className="font-semibold">{t.collector.noMatchesTitle}</p>
          <p className="mt-1 text-sm text-[#5F5E5A]">{t.collector.noMatchesHint}</p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-4 min-h-12 rounded-xl border border-[#D3D1C7] px-4 font-medium hover:border-[#0F6E56]"
          >
            {t.collector.clearFilters}
          </button>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {filteredVisits.map((visit) => {
            const info = getPropertyInfo(visit.propertyId)
            if (!info) return null
            return (
              <PropertyCard
                key={visit.id}
                visit={visit}
                property={info}
                onOpen={() => setSelectedVisitId(visit.id)}
              />
            )
          })}
        </div>
      )}

      {selectedVisit && selectedProperty && (
        <PropertyDetailPanel
          visit={selectedVisit}
          property={selectedProperty}
          collectorName={employee.name}
          onClose={() => setSelectedVisitId(null)}
        />
      )}
    </div>
  )
}
