import { useEffect } from 'react'
import { X } from 'lucide-react'
import type { AssignedVisit, EmployeePropertyInfo } from './mockEmployeeData'
import { PriorityBadge, VisitStatusBadge } from './VisitBadges'

interface PropertyDetailPanelProps {
  visit: AssignedVisit
  property: EmployeePropertyInfo
  collectorName: string
  onClose: () => void
  // Supervisor mode: hides owner and tax details (illustrative demo restriction).
  restricted?: boolean
}

export function PropertyDetailPanel({
  visit,
  property,
  collectorName,
  onClose,
  restricted = false,
}: PropertyDetailPanelProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [onClose])

  const outstanding = property.assessedTax - property.paidAmount

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <div
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="property-detail-title"
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-5 sm:rounded-3xl"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 id="property-detail-title" className="text-lg font-semibold">
              {property.propertyId}
            </h2>
            <p className="text-sm text-[#5F5E5A]">
              {restricted ? `${property.ward} · ${collectorName}` : property.ownerName}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close property details"
            className="flex min-h-12 min-w-12 shrink-0 items-center justify-center rounded-full border border-[#D3D1C7] text-[#5F5E5A]"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 rounded-2xl border border-[#D3D1C7] bg-[#FAF9F5] p-4">
          <div className="flex flex-wrap items-center gap-2">
            <VisitStatusBadge status={visit.visitStatus} />
            <PriorityBadge priority={visit.priority} />
          </div>
          {!restricted && visit.priorityReason && (
            <p className="mt-2 text-sm text-[#2C2C2A]">{visit.priorityReason}</p>
          )}
          <p className="mt-2 text-sm text-[#5F5E5A]">
            Assigned to {collectorName} · {property.ward}
          </p>
        </div>

        {restricted ? (
          <div className="mt-4 rounded-2xl border border-amber-200 bg-[#FDF6E9] p-4 text-sm">
            <p className="font-semibold text-[#A65E00]">Restricted in Supervisor view</p>
            <p className="mt-1">
              Owner and tax details are hidden here and visible only to the assigned Bill
              Collector. This is an illustrative demo restriction — not real security.
            </p>
          </div>
        ) : (
          <>
            <h3 className="mt-5 font-semibold">Property details</h3>
            <dl className="mt-2 grid gap-2 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-[#5F5E5A]">Owner</dt>
                <dd>{property.ownerName}</dd>
              </div>
              <div>
                <dt className="text-[#5F5E5A]">Address</dt>
                <dd>{property.address}</dd>
              </div>
              <div>
                <dt className="text-[#5F5E5A]">Ward</dt>
                <dd>{property.ward}</dd>
              </div>
              <div>
                <dt className="text-[#5F5E5A]">Property type</dt>
                <dd>{property.propertyType}</dd>
              </div>
              <div>
                <dt className="text-[#5F5E5A]">Area</dt>
                <dd>{property.areaSqFt} sq ft</dd>
              </div>
              <div>
                <dt className="text-[#5F5E5A]">Location</dt>
                <dd>
                  {property.village}, {property.taluk}, {property.district}
                </dd>
              </div>
            </dl>

            <h3 className="mt-5 font-semibold">Tax summary (FY 2026-27)</h3>
            <div className="mt-2 grid grid-cols-3 gap-3 rounded-2xl border border-[#D3D1C7] p-4 text-center">
              <div>
                <p className="text-xs text-[#5F5E5A]">Assessed</p>
                <p className="font-bold">₹{property.assessedTax}</p>
              </div>
              <div>
                <p className="text-xs text-[#5F5E5A]">Paid</p>
                <p className="font-bold">₹{property.paidAmount}</p>
              </div>
              <div>
                <p className="text-xs text-[#5F5E5A]">Outstanding</p>
                <p className="font-bold">₹{outstanding}</p>
              </div>
            </div>
            {property.dueDate && (
              <p className="mt-2 text-xs text-[#5F5E5A]">Due date: {property.dueDate}</p>
            )}
          </>
        )}

        <div className="mt-6 flex gap-3">
          {!restricted && (
            <button
              type="button"
              disabled
              className="min-h-12 flex-1 rounded-xl bg-[#0F6E56] px-4 font-medium text-white opacity-50"
            >
              Record visit outcome — coming soon
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className={
              restricted
                ? 'min-h-12 flex-1 rounded-xl bg-[#0F6E56] px-4 font-medium text-white hover:bg-[#085041]'
                : 'min-h-12 flex-1 rounded-xl border border-[#D3D1C7] px-4 font-medium hover:border-[#0F6E56]'
            }
          >
            Close
          </button>
        </div>
        <p className="mt-3 text-xs text-[#5F5E5A] text-center">
          {restricted
            ? 'Demo panel — supervisors can review assignment status only. Recording visit outcomes is a Bill Collector action in a later phase.'
            : 'Demo details panel — recording a visit outcome opens in a later phase. Nothing is saved in this prototype.'}
        </p>
      </div>
    </div>
  )
}
