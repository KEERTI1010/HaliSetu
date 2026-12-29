import type { Lang } from './translations'

export const adminTranslations: Record<Lang, {
  welcome: string
  demoNotice: string
  navOverview: string
  navPropertyManagement: string
  navEmployeeManagement: string
  navServiceRequests: string
  totalProperties: string
  totalTaxCollected: string
  pendingTax: string
  registeredEmployees: string
  recentActivity: string
  propertyManagement: string
  searchPlaceholder: string
  allWards: string
  propertyId: string
  owner: string
  ward: string
  taxAmount: string
  paymentStatus: string
  viewDetails: string
  noProperties: string
  address: string
  propertyType: string
  outstanding: string
  assessed: string
  paid: string
  dueDate: string
  statusPaid: string
  statusOutstanding: string
  statusUnpaid: string
  statusActive: string
  employeeManagement: string
  name: string
  role: string
  assignedWard: string
  status: string
  serviceRequests: string
  corrections: string
  complaints: string
  assisted: string
  noRequests: string
  reqCategory: string
  reqDate: string
  reqRequestedChange: string
  reqReason: string
  reqDescription: string
  delete: string
  deleteConfirm: string
}> = {
  en: {
    welcome: 'Admin Dashboard',
    demoNotice: 'Demo data · Simulated environment',
    navOverview: 'Overview',
    navPropertyManagement: 'Property Management',
    navEmployeeManagement: 'Employee Management',
    navServiceRequests: 'Service Requests',
    totalProperties: 'Total Properties',
    totalTaxCollected: 'Total Tax Collected',
    pendingTax: 'Pending Tax',
    registeredEmployees: 'Registered Employees',
    recentActivity: 'Recent Activity',
    propertyManagement: 'Property Management',
    searchPlaceholder: 'Search by property ID, owner or address…',
    allWards: 'All wards',
    propertyId: 'Property ID',
    owner: 'Owner',
    ward: 'Ward',
    taxAmount: 'Tax Amount',
    paymentStatus: 'Payment Status',
    viewDetails: 'View Details',
    noProperties: 'No properties found',
    address: 'Address',
    propertyType: 'Property Type',
    outstanding: 'Remaining Amount',
    assessed: 'Tax Assessed',
    paid: 'Amount Paid',
    dueDate: 'Due date',
    statusPaid: 'Fully Paid',
    statusOutstanding: 'Partially Paid',
    statusUnpaid: 'Unpaid',
    statusActive: 'Active',
    employeeManagement: 'Employee Management',
    name: 'Name',
    role: 'Role',
    assignedWard: 'Assigned Ward',
    status: 'Status',
    serviceRequests: 'Service Requests',
    corrections: 'Corrections',
    complaints: 'Complaints',
    assisted: 'Assisted Requests',
    noRequests: 'No requests',
    reqCategory: 'Category',
    reqDate: 'Date',
    reqRequestedChange: 'Requested Change',
    reqReason: 'Reason',
    reqDescription: 'Description',
    delete: 'Delete',
    deleteConfirm: 'Delete this request? This cannot be undone.',
  },
  kn: {
    welcome: 'ಆಡ್ಮಿನ್ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    demoNotice: 'ಡೆಮೊ ಡೇಟಾ · ಸಿಮ್ಯುಲೇಟೆಡ್ ಪರಿಸರ',
    navOverview: 'ಸಾರಾಂಶ',
    navPropertyManagement: 'ಆಸ್ತಿ ನಿರ್ವಹಣೆ',
    navEmployeeManagement: 'ಉದ್ಯೋಗಿ ನಿರ್ವಹಣೆ',
    navServiceRequests: 'ಸೇವಾ ವಿನಂತಿಗಳು',
    totalProperties: 'ಒಟ್ಟು ಆಸ್ತಿಗಳು',
    totalTaxCollected: 'ಒಟ್ಟು ಸಂಗ್ರಹಿತ ಪಾವತಿ',
    pendingTax: 'ಬಾಕಿ ಪಾವತಿ',
    registeredEmployees: 'ನಂತರ ಉದ್ಯೋಗಿಗಳು',
    recentActivity: 'ಇತ್ತಲೆಯ ಚಟುವಟಿಕೆಗಳು',
    propertyManagement: 'ಆಸ್ತಿ ನಿರ್ವಹಣೆ',
    searchPlaceholder: 'ಆಸ್ತಿ ID, ಮಾಲೀಕರ ಅಥವಾ ವಿಳಾಸದಿಂದ ಹುಡುಕಿ…',
    allWards: 'ಎಲ್ಲಾ ಅಂಚೆಗಳು',
    propertyId: 'ಆಸ್ತಿ ID',
    owner: 'ಮಾಲೀಕರ',
    ward: 'ಅಂಚೆ',
    taxAmount: 'ಪಾವತಿ ಮೊತ್ತ',
    paymentStatus: 'ಪಾವತಿ ಸ್ಥಿತಿ',
    viewDetails: 'ವಿವರಗಳು ನೋಡಿ',
    noProperties: 'ಯಾವುದೇ ಆಸ್ತಿ ಪತ್ತೆಯಾಗಿಲ್ಲ',
    address: 'ವಿಳಾಸ',
    propertyType: 'ಆಸ್ತಿ ಪ್ರಕಾರ',
    outstanding: 'ಉಳಿಯುವ ಮೊತ್ತ',
    assessed: 'ತೆರಿಗೆ',
    paid: 'ಪಾವತಿ',
    dueDate: 'ಅಂತಿಮ ದಿನಾಂಕ',
    statusPaid: 'ಪೂರ್ಣ ಪಾವತಿ',
    statusOutstanding: 'ಭಾಗವಾಗಿ ಪಾವತಿ',
    statusUnpaid: 'ಅಪಾವತಿ',
    statusActive: 'ಕ್ರಿಯಾಶೀಲ',
    employeeManagement: 'ಉದ್ಯೋಗಿ ನಿರ್ವಹಣೆ',
    name: 'ಹೆಸರು',
    role: 'ಪಾತ್ರ',
    assignedWard: 'ನಿಯೋಜಿತ ಅಂಚೆ',
    status: 'ಸ್ಥಿತಿ',
    serviceRequests: 'ಸೇವಾ ವಿನಂತಿಗಳು',
    corrections: 'ತಿದ್ದುಪಡಿ ವಿನಂತಿಗಳು',
    complaints: 'ದೂರುಗಳು',
    assisted: 'ಸಹಾಯ ವಿನಂತಿಗಳು',
    noRequests: 'ಯಾವುದೇ ವಿನಂತಿಗಳು ಇಲ್ಲ',
    reqCategory: 'ವಿಭಾಗ',
    reqDate: 'ದಿನಾಂಕ',
    reqRequestedChange: 'ವಿನಂತಿಸಿದ ತಿದ್ದುಪಡಿ',
    reqReason: 'ಕಾರಣ',
    reqDescription: 'ವಿವರಣೆ',
    delete: 'ಅಗತ್ಯ ನಿರ್ಬಂಧಿಸಿ',
    deleteConfirm: 'ಈ ವಿನಂತಿಯನ್ನು ಅಗತ್ಯ ನಿರ್ಬಂಧಿಸಿ? ಇದನ್ನು ರದ್ದು ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ.',
  },
  hi: {
    welcome: 'प्रशासक डैशबोर्ड',
    demoNotice: 'डेमो डेटा · सिम्युलेटेड',
    navOverview: 'सारांश',
    navPropertyManagement: 'संपत्ति प्रबंधन',
    navEmployeeManagement: 'कर्मचारी प्रबंधन',
    navServiceRequests: 'सेवा अनुरोध',
    totalProperties: 'कुल संपत्तियाँ',
    totalTaxCollected: 'कुल इकट्ठा कर',
    pendingTax: 'शेष कर',
    registeredEmployees: 'पंजीकृत कर्मचारी',
    recentActivity: 'हालिया गतिविधियाँ',
    propertyManagement: 'संपत्ति प्रबंधन',
    searchPlaceholder: 'संपत्ति ID, मालिक या पता से खोजें…',
    allWards: 'सभी वार्ड',
    propertyId: 'संपत्ति ID',
    owner: 'मालिक',
    ward: 'वार्ड',
    taxAmount: 'कर राशि',
    paymentStatus: 'भुगतान स्थिति',
    viewDetails: 'विवरण देखें',
    noProperties: 'कोई संपत्ति नहीं',
    address: 'पता',
    propertyType: 'संपत्ति प्रकार',
    outstanding: 'शेष राशि',
    assessed: 'कर निर्धारित',
    paid: 'भुगतान की गई राशि',
    dueDate: 'अंतिम तिथि',
    statusPaid: 'पूर्ण भुगतान',
    statusOutstanding: 'आंशिक भुगतान',
    statusUnpaid: 'अभी भुगतान',
    statusActive: 'सक्रिय',
    employeeManagement: 'कर्मचारी प्रबंधन',
    name: 'नाम',
    role: 'भूमिका',
    assignedWard: 'नियुक्त वार्ड',
    status: 'स्थिति',
    serviceRequests: 'सेवा अनुरोध',
    corrections: 'सुधार अनुरोध',
    complaints: 'शिकायतें',
    assisted: 'सहायता अनुरोध',
    noRequests: 'कोई अनुरोध नहीं',
    reqCategory: 'श्रेणी',
    reqDate: 'दिनांक',
    reqRequestedChange: 'अनुरोधित सुधार',
    reqReason: 'कारण',
    reqDescription: 'विवरण',
    delete: 'हटाएँ',
    deleteConfirm: 'इस अनुरोध को हटाएँ? यह दोहराया नहीं जा सकता।',
  },
}
