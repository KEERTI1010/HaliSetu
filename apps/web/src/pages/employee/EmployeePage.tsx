import { useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { ClipboardList, MoreHorizontal, ScanLine } from 'lucide-react'
import { employees } from '../../features/employee/mockEmployeeData'
import { EmployeeHeader } from '../../features/employee/EmployeeHeader'
import { SyncBanner } from '../../features/employee/SyncBanner'
import { EmployeeBottomNav } from '../../features/employee/EmployeeBottomNav'
import { ComingSoon } from '../../features/employee/ComingSoon'
import { EmployeeTodayPage } from './EmployeeTodayPage'

export function EmployeePage() {
  const [currentEmployeeId, setCurrentEmployeeId] = useState(employees[0].id)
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
              <ComingSoon
                title="Scan property QR"
                description="Scan a property's QR code to open its record during a field visit. No scanning happens in this demo phase."
                icon={<ScanLine size={28} aria-hidden="true" />}
              />
            }
          />
          <Route
            path="visits"
            element={
              <ComingSoon
                title="Visit history"
                description="See completed visits and outcomes from previous days here. Visit recording opens in a later phase."
                icon={<ClipboardList size={28} aria-hidden="true" />}
              />
            }
          />
          <Route
            path="more"
            element={
              <ComingSoon
                title="More"
                description="Profile settings, sync options and other employee tools will appear here in a later phase."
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
