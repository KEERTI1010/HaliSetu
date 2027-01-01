import { lazy, Suspense, useState } from 'react'
import { Navigate, Route, Routes, useSearchParams } from 'react-router-dom'
import { ClipboardList, MoreHorizontal } from 'lucide-react'
import { employees } from '../../features/employee/mockEmployeeData'
import { EmployeeHeader } from '../../features/employee/EmployeeHeader'
import { SyncBanner } from '../../features/employee/SyncBanner'
import { EmployeeBottomNav } from '../../features/employee/EmployeeBottomNav'
import { ComingSoon } from '../../features/employee/ComingSoon'
import { EmployeeTodayPage } from './EmployeeTodayPage'
import { PropertyQrPage } from './PropertyQrPage'
import { useLanguage } from '../../context/LanguageContext.tsx'
import { employeeTranslations } from '../../locales/employeeTranslations'

// Lazy-loaded so the QR scanning library is only downloaded on the Scan tab.
const EmployeeScanPage = lazy(() =>
  import('./EmployeeScanPage').then((m) => ({ default: m.EmployeeScanPage })),
)

export function EmployeePage() {
  const { lang } = useLanguage()
  const t = employeeTranslations[lang]
  const [searchParams] = useSearchParams()
  const [currentEmployeeId, setCurrentEmployeeId] = useState<string>(() => {
    const requestedId = searchParams.get('employeeId')
    if (requestedId && employees.some((e) => e.id === requestedId)) {
      return requestedId
    }
    return employees[0].id
  })
  const currentEmployee = employees.find((e) => e.id === currentEmployeeId) ?? employees[0]

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#2C2C2A]">
      <div className="sticky top-0 z-30">
        <EmployeeHeader
          employee={currentEmployee}
          employees={employees}
          onSelectEmployee={setCurrentEmployeeId}
        />
        <SyncBanner />
      </div>

      <main className="mx-auto max-w-3xl px-4 pb-28 pt-4">
        <Routes>
          <Route index element={<EmployeeTodayPage employee={currentEmployee} />} />
          <Route
            path="scan"
            element={
              <Suspense
                fallback={
                  <div className="rounded-2xl border border-[#D3D1C7] bg-white p-6 text-center text-sm text-[#5F5E5A]">
                    Loading scanner…
                  </div>
                }
              >
                <EmployeeScanPage employee={currentEmployee} />
              </Suspense>
            }
          />
          <Route
            path="qr"
            element={<PropertyQrPage />}
          />
          <Route
            path="visits"
            element={
              <ComingSoon
                title={t.comingSoon.visitHistoryTitle}
                description={t.comingSoon.visitHistoryDescription}
                icon={<ClipboardList size={28} aria-hidden="true" />}
              />
            }
          />
          <Route
            path="more"
            element={
              <ComingSoon
                title={t.comingSoon.moreTitle}
                description={t.comingSoon.moreDescription}
                icon={<MoreHorizontal size={28} aria-hidden="true" />}
              />
            }
          />
          <Route path="*" element={<Navigate to="/employee" replace />} />
        </Routes>
      </main>

      <EmployeeBottomNav />
    </div>
  )
}
