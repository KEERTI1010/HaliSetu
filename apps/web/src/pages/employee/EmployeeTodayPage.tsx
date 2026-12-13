import {
  assignedVisits,
  employees,
  type Employee,
} from '../../features/employee/mockEmployeeData'
import { CollectorToday } from '../../features/employee/CollectorToday'
import { SupervisorOverview } from '../../features/employee/SupervisorOverview'

export function EmployeeTodayPage({ employee }: { employee: Employee }) {
  if (employee.role === 'Supervisor') {
    return <SupervisorOverview employees={employees} visits={assignedVisits} />
  }
  // Keyed by employee so search/filters reset when the demo user changes.
  return <CollectorToday key={employee.id} employee={employee} />
}
