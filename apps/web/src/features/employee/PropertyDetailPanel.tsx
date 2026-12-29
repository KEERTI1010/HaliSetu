import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import type { AssignedVisit, EmployeePropertyInfo } from './mockEmployeeData'
import { PriorityBadge, VisitStatusBadge } from './VisitBadges'
import { useLanguage } from '../../context/LanguageContext.tsx'
import { totalPaidAmount } from '../../lib/payments'
import { dashboardTranslations } from '../../locales/dashboardTranslations'
import {
  employeeTranslations,
  priorityReasonTranslations,
  translateAddress,
  translateLocation,
  translateName,
  translateWard,
} from '../../locales/employeeTranslations'

interface PropertyDetailPanelProps {
  visit: AssignedVisit
  property: EmployeePropertyInfo
  collectorName: string
  onClose: () => void
  // Visit outcomes are recorded by Bill Collectors; supervisors pass false for review-only access.
  canRecordVisit?: boolean
}

export function PropertyDetailPanel({
  visit,
  property,
  collectorName,
  onClose,
  canRecordVisit = true,
}: PropertyDetailPanelProps) {
  const { lang } = useLanguage()
  const t = employeeTranslations[lang]
  const priorityReasonLabel = visit.priorityReason
    ? (priorityReasonTranslations[visit.priorityReason]?.[lang] ?? visit.priorityReason)
    : null
  const assignedToLine = t.propertyDetails.assignedToWard
    .replace('{collector}', translateName(collectorName, t))
    .replace('{ward}', translateWard(property.ward, t))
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

  const [, setTick] = useState(0)
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'hallisetu_payments') setTick((v) => v + 1)
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const paid = totalPaidAmount(property.propertyId, property.paidAmount)
  const outstanding = Math.max(0, property.assessedTax - paid)
  const status = paid >= property.assessedTax ? 'paid' : paid > 0 ? 'due' : 'overdue'
  const statusLabel =
    status === 'paid'
      ? dashboardTranslations[lang].statusPaid
      : status === 'due'
        ? dashboardTranslations[lang].statusDue
        : dashboardTranslations[lang].statusOverdue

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
            <p className="text-sm text-[#5F5E5A]">{translateName(property.ownerName, t)}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.propertyDetails.closeAria}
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
          {visit.priorityReason && (
            <p className="mt-2 text-sm text-[#2C2C2A]">{priorityReasonLabel}</p>
          )}
          <p className="mt-2 text-sm text-[#5F5E5A]">{assignedToLine}</p>
        </div>

        <h3 className="mt-5 font-semibold">{t.propertyDetails.title}</h3>
        <dl className="mt-2 grid gap-2 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-[#5F5E5A]">{t.propertyDetails.owner}</dt>
            <dd>{translateName(property.ownerName, t)}</dd>
          </div>
          <div>
            <dt className="text-[#5F5E5A]">{t.propertyDetails.address}</dt>
            <dd>{translateAddress(property.address, t)}</dd>
          </div>
          <div>
            <dt className="text-[#5F5E5A]">{t.propertyDetails.ward}</dt>
            <dd>{translateWard(property.ward, t)}</dd>
          </div>
          <div>
            <dt className="text-[#5F5E5A]">{t.propertyDetails.propertyType}</dt>
            <dd>{(t.propertyTypes as Record<string, string>)[property.propertyType] ?? property.propertyType}</dd>
          </div>
          <div>
            <dt className="text-[#5F5E5A]">{t.propertyDetails.area}</dt>
            <dd>
              {property.areaSqFt} {t.propertyDetails.areaUnit}
            </dd>
          </div>
          <div>
            <dt className="text-[#5F5E5A]">{t.propertyDetails.location}</dt>
            <dd>
              {`${translateLocation(property.village, t)}, ${translateLocation(property.taluk, t)}, ${translateLocation(property.district, t)}`}
            </dd>
          </div>
        </dl>

        <h3 className="mt-5 font-semibold">{t.propertyDetails.taxSummaryTitle}</h3>
        <div className="mt-2 grid grid-cols-3 gap-3 rounded-2xl border border-[#D3D1C7] p-4 text-center">
          <div>
            <p className="text-xs text-[#5F5E5A]">{t.propertyDetails.assessed}</p>
            <p className="font-bold">₹{property.assessedTax}</p>
          </div>
          <div>
            <p className="text-xs text-[#5F5E5A]">{t.propertyDetails.paid}</p>
            <p className="font-bold">₹{paid}</p>
          </div>
          <div>
            <p className="text-xs text-[#5F5E5A]">{t.propertyDetails.outstanding}</p>
            <p className="font-bold">₹{outstanding}</p>
          </div>
        </div>
        <p className="mt-2 text-xs text-[#5F5E5A]">{statusLabel}</p>
        {property.dueDate && (
          <p className="mt-2 text-xs text-[#5F5E5A]">{`${t.propertyDetails.dueDate}: ${property.dueDate}`}</p>
        )}

        <div className="mt-6 flex gap-3">
          {canRecordVisit && (
            <button
              type="button"
              disabled
              className="min-h-12 flex-1 rounded-xl bg-[#0F6E56] px-4 font-medium text-white opacity-50"
            >
              {t.propertyDetails.recordVisitComingSoon}
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className={
              canRecordVisit
                ? 'min-h-12 flex-1 rounded-xl border border-[#D3D1C7] px-4 font-medium hover:border-[#0F6E56]'
                : 'min-h-12 flex-1 rounded-xl bg-[#0F6E56] px-4 font-medium text-white hover:bg-[#085041]'
            }
          >
            {t.propertyDetails.close}
          </button>
        </div>
        <p className="mt-3 text-xs text-[#5F5E5A] text-center">
          {canRecordVisit ? t.detailNotes.collector : t.detailNotes.supervisor}
        </p>
      </div>
    </div>
  )
}
