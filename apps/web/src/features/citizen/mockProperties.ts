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
]
