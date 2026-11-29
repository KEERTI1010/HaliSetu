export interface Property {
  propertyId: string
  ownerName: string
  address: string
  ward: string
  propertyType: string
  areaSqFt: number
  outstandingDue: number
}

export const mockProperties: Property[] = [
  {
    propertyId: 'HS-DEMO-1001',
    ownerName: 'Ramesh Gowda',
    address: 'House 12, Main Road, Demo Halli',
    ward: 'Ward 3',
    propertyType: 'Residential',
    areaSqFt: 1200,
    outstandingDue: 2450,
  },
  {
    propertyId: 'HS-DEMO-1002',
    ownerName: 'Lakshmi Devi',
    address: 'House 45, Temple Street, Demo Halli',
    ward: 'Ward 1',
    propertyType: 'Residential',
    areaSqFt: 980,
    outstandingDue: 0,
  },
]
