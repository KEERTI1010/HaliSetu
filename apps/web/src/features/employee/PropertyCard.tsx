import { MapPin } from 'lucide-react'
import type { AssignedVisit, EmployeePropertyInfo } from './mockEmployeeData'
import { PriorityBadge, VisitStatusBadge } from './VisitBadges'

interface PropertyCardProps {
  visit: AssignedVisit
  property: EmployeePropertyInfo
  onOpen: () => void
}

export function PropertyCard({ visit, property, onOpen }: PropertyCardProps) {
  const reasonClass = visit.priority === 'High' ? 'text-red-700' : 'text-[#A65E00]'

  return (
    <button
      type="button"
      onClick={onOpen}
      className="w-full rounded-2xl border border-[#D3D1C7] bg-white p-4 text-left shadow-sm"
    >
      <span className="flex items-start justify-between gap-3">
        <span className="font-semibold">{property.propertyId}</span>
        <PriorityBadge priority={visit.priority} />
      </span>
      <span className="mt-1 block font-medium">{property.ownerName}</span>
      <span className="mt-1 flex items-center gap-1 text-sm text-[#5F5E5A]">
        <MapPin size={14} className="shrink-0" aria-hidden="true" />
        {property.ward} · {property.address}
      </span>
      <span className="mt-3 block">
        <VisitStatusBadge status={visit.visitStatus} />
      </span>
      {visit.priorityReason && (
        <span className={`mt-2 block text-xs ${reasonClass}`}>{visit.priorityReason}</span>
      )}
    </button>
  )
}
