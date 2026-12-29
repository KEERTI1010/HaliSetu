export interface Transaction {
  id: string
  date: string
  amount: number
  status: string
}

export interface Property {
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
  transactions: Transaction[]
}

export const mockProperties: Property[] = [
  {
    propertyId: 'HS-DEMO-1001',
    ownerName: 'Ramesh Gowda',
    address: 'House 12, Main Road, Demo Halli',
    ward: 'Ward 3',
    propertyType: 'Residential',
    areaSqFt: 1200,
    village: 'Demo Halli',
    taluk: 'Bantwal',
    district: 'Dakshina Kannada',
    assessedTax: 3200,
    paidAmount: 750,
    dueDate: '2026-12-31',
    transactions: [
      { id: 'TXN-DEMO-001', date: '2026-04-10', amount: 750, status: 'Paid' },
    ],
  },
  {
    propertyId: 'HS-DEMO-1002',
    ownerName: 'Lakshmi Devi',
    address: 'House 45, Temple Street, Demo Halli',
    ward: 'Ward 1',
    propertyType: 'Residential',
    areaSqFt: 980,
    village: 'Demo Halli',
    taluk: 'Bantwal',
    district: 'Dakshina Kannada',
    assessedTax: 2600,
    paidAmount: 2600,
    dueDate: '2026-12-31',
    transactions: [
      { id: 'TXN-DEMO-002', date: '2026-03-15', amount: 2600, status: 'Paid' },
    ],
  },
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
    transactions: [],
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
    transactions: [],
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
    transactions: [],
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
    transactions: [],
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
    transactions: [],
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
    transactions: [],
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
    transactions: [],
  },
]
