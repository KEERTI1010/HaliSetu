import { mockProperties } from '../citizen/mockProperties'

export type Priority = 'High' | 'Medium' | 'Routine'
export type VisitStatus = 'Pending' | 'In Progress' | 'Completed'
export type EmployeeRole = 'Bill Collector' | 'Supervisor'

export interface Employee {
  id: string
  name: string
  role: EmployeeRole
  assignedWard: string
}

export interface EmployeePropertyInfo {
  propertyId: string
  ownerName: string
  address: string
  ward: string
  propertyType: string
  areaSqFt: number
  village: string
  taluk: string
  district: string
  assessedTax: number
  paidAmount: number
  dueDate: string | null
}

export interface AssignedVisit {
  id: string
  propertyId: string
  collectorId: string
  visitStatus: VisitStatus
  priority: Priority
  priorityReason: string | null
}

export interface VisitSummary {
  total: number
  pending: number
  completed: number
  highPriority: number
}

// "Pending" means the visit is not completed yet (Pending or In Progress),
// so Total = Pending + Completed always holds.
export function summarizeVisits(visits: AssignedVisit[]): VisitSummary {
  return {
    total: visits.length,
    pending: visits.filter((v) => v.visitStatus !== 'Completed').length,
    completed: visits.filter((v) => v.visitStatus === 'Completed').length,
    highPriority: visits.filter((v) => v.priority === 'High').length,
  }
}

export const employees: Employee[] = [
  { id: 'EMP-001', name: 'Suresh Kumar', role: 'Bill Collector', assignedWard: 'Ward 3' },
  { id: 'EMP-002', name: 'Priya Shetty', role: 'Bill Collector', assignedWard: 'Ward 1' },
  { id: 'EMP-003', name: 'Manjunath R.', role: 'Supervisor', assignedWard: 'All wards (Demo Halli)' },
]

// Fictional Demo Halli properties used only by the employee module.
// HS-DEMO-1001 and HS-DEMO-1002 are reused from the citizen mock data.
export const extraProperties: EmployeePropertyInfo[] = [
  {
    propertyId: 'HS-DEMO-1003',
    ownerName: 'Kavitha Reddy',
    address: 'House 8, Cross Road, Demo Halli',
    ward: 'Ward 3',
    propertyType: 'Residential',
    areaSqFt: 1050,
    village: 'Demo Halli',
    taluk: 'Bantwal',
    district: 'Dakshina Kannada',
    assessedTax: 3000,
    paidAmount: 1200,
    dueDate: '2026-12-31',
  },
  {
    propertyId: 'HS-DEMO-1004',
    ownerName: 'Mohammed Farooq',
    address: 'House 22, Market Street, Demo Halli',
    ward: 'Ward 1',
    propertyType: 'Commercial',
    areaSqFt: 860,
    village: 'Demo Halli',
    taluk: 'Bantwal',
    district: 'Dakshina Kannada',
    assessedTax: 2900,
    paidAmount: 0,
    dueDate: '2026-12-31',
  },
  {
    propertyId: 'HS-DEMO-1005',
    ownerName: 'Anand Rao',
    address: 'House 5, Lake View Road, Demo Halli',
    ward: 'Ward 3',
    propertyType: 'Residential',
    areaSqFt: 1400,
    village: 'Demo Halli',
    taluk: 'Bantwal',
    district: 'Dakshina Kannada',
    assessedTax: 2100,
    paidAmount: 2100,
    dueDate: '2026-12-31',
  },
  {
    propertyId: 'HS-DEMO-1006',
    ownerName: 'Sunita Bai',
    address: 'House 31, Gandhi Nagar, Demo Halli',
    ward: 'Ward 1',
    propertyType: 'Residential',
    areaSqFt: 920,
    village: 'Demo Halli',
    taluk: 'Bantwal',
    district: 'Dakshina Kannada',
    assessedTax: 2400,
    paidAmount: 1500,
    dueDate: '2026-12-31',
  },
  {
    propertyId: 'HS-DEMO-1007',
    ownerName: 'Deepa Nair',
    address: 'House 17, School Road, Demo Halli',
    ward: 'Ward 3',
    propertyType: 'Residential',
    areaSqFt: 1320,
    village: 'Demo Halli',
    taluk: 'Bantwal',
    district: 'Dakshina Kannada',
    assessedTax: 3600,
    paidAmount: 1800,
    dueDate: '2026-12-31',
  },
  {
    propertyId: 'HS-DEMO-1008',
    ownerName: 'Vijay Kumar',
    address: 'House 40, Temple Street, Demo Halli',
    ward: 'Ward 1',
    propertyType: 'Residential',
    areaSqFt: 780,
    village: 'Demo Halli',
    taluk: 'Bantwal',
    district: 'Dakshina Kannada',
    assessedTax: 1900,
    paidAmount: 1900,
    dueDate: '2026-12-31',
  },
  {
    // Intentionally NOT in assignedVisits: a known Demo Halli property outside
    // the Suresh/Priya team scope, used to test supervisor scope denial.
    propertyId: 'HS-DEMO-1009',
    ownerName: 'Gopal Patil',
    address: 'House 52, Station Road, Demo Halli',
    ward: 'Ward 2',
    propertyType: 'Residential',
    areaSqFt: 1150,
    village: 'Demo Halli',
    taluk: 'Bantwal',
    district: 'Dakshina Kannada',
    assessedTax: 2750,
    paidAmount: 0,
    dueDate: '2026-12-31',
  },
]

export function getPropertyInfo(propertyId: string): EmployeePropertyInfo | null {
  const citizenProperty = mockProperties.find((p) => p.propertyId === propertyId)
  if (citizenProperty) {
    return {
      propertyId: citizenProperty.propertyId,
      ownerName: citizenProperty.ownerName,
      address: citizenProperty.address,
      ward: citizenProperty.ward,
      propertyType: citizenProperty.propertyType,
      areaSqFt: citizenProperty.areaSqFt,
      village: citizenProperty.village,
      taluk: citizenProperty.taluk,
      district: citizenProperty.district,
      assessedTax: citizenProperty.assessedTax,
      paidAmount: citizenProperty.paidAmount,
      dueDate: citizenProperty.dueDate,
    }
  }
  return extraProperties.find((p) => p.propertyId === propertyId) ?? null
}

export const assignedVisits: AssignedVisit[] = [
  {
    id: 'VISIT-001',
    propertyId: 'HS-DEMO-1001',
    collectorId: 'EMP-001',
    visitStatus: 'Pending',
    priority: 'High',
    priorityReason: 'Outstanding ₹2,450 after a part payment of ₹750',
  },
  {
    id: 'VISIT-002',
    propertyId: 'HS-DEMO-1003',
    collectorId: 'EMP-001',
    visitStatus: 'Pending',
    priority: 'Medium',
    priorityReason: 'Outstanding ₹1,800 — collect before the 31 Dec 2026 due date',
  },
  {
    id: 'VISIT-003',
    propertyId: 'HS-DEMO-1005',
    collectorId: 'EMP-001',
    visitStatus: 'Completed',
    priority: 'Routine',
    priorityReason: null,
  },
  {
    id: 'VISIT-004',
    propertyId: 'HS-DEMO-1007',
    collectorId: 'EMP-001',
    visitStatus: 'In Progress',
    priority: 'Medium',
    priorityReason: 'Follow-up: balance payment promised by owner',
  },
  {
    id: 'VISIT-005',
    propertyId: 'HS-DEMO-1002',
    collectorId: 'EMP-002',
    visitStatus: 'Completed',
    priority: 'Routine',
    priorityReason: null,
  },
  {
    id: 'VISIT-006',
    propertyId: 'HS-DEMO-1004',
    collectorId: 'EMP-002',
    visitStatus: 'Pending',
    priority: 'High',
    priorityReason: 'No payment received this year — ₹2,900 outstanding',
  },
  {
    id: 'VISIT-007',
    propertyId: 'HS-DEMO-1006',
    collectorId: 'EMP-002',
    visitStatus: 'Pending',
    priority: 'Medium',
    priorityReason: 'Part payment received — ₹900 outstanding',
  },
  {
    id: 'VISIT-008',
    propertyId: 'HS-DEMO-1008',
    collectorId: 'EMP-002',
    visitStatus: 'In Progress',
    priority: 'Routine',
    priorityReason: null,
  },
]

export function getVisitsForEmployee(employeeId: string): AssignedVisit[] {
  return assignedVisits.filter((v) => v.collectorId === employeeId)
}

// Fictional sync information for the demo banner.
// No real offline synchronization exists in this prototype.
export const syncInfo = {
  lastSyncedLabel: 'Today, 8:30 AM',
  note: 'Demo only — offline sync is not implemented in this prototype yet.',
}
