import type { Lang } from './translations'

export const dashboardTranslations: Record<Lang, {
  welcome: string
  propertyId: string
  village: string
  financialYear: string
  assessed: string
  paid: string
  outstanding: string
  statusPaid: string
  statusDue: string
  statusOverdue: string
  propertyDetails: string
  owner: string
  propertyType: string
  ward: string
  taluk: string
  district: string
  area: string
  quickActions: string
  payTax: string
  history: string
  receipt: string
  correction: string
  help: string
  paymentHistory: string
  demoLabel: string
  comingSoon: string
  noVerification: string
  noTransactions: string
  dueDate: string
  receiptLink: string
  propertyTypes: {
    residential: string
    commercial: string
  }
}> = {
  en: {
    welcome: 'Welcome to HalliSetu',
    propertyId: 'Property ID',
    village: 'Village',
    financialYear: 'Financial Year 2026-27',
    assessed: 'Total Tax Assessed',
    paid: 'Amount Paid',
    outstanding: 'Outstanding Amount',
    statusPaid: 'Paid',
    statusDue: 'Due Soon',
    statusOverdue: 'Overdue',
    propertyDetails: 'Property Details',
    owner: 'Owner Name',
    propertyType: 'Property Type',
    ward: 'Ward',
    taluk: 'Taluk',
    district: 'District',
    area: 'Area (sq ft)',
    quickActions: 'Quick Actions',
    payTax: 'Pay Tax',
    history: 'View Payment History',
    receipt: 'Download Receipt',
    correction: 'Request Property Correction',
    help: 'Get Help',
    paymentHistory: 'Payment History',
    demoLabel: 'Demo data · Simulated payment',
    comingSoon: 'Coming soon',
    noVerification: 'Please verify your property first.',
    noTransactions: 'No transactions',
    dueDate: 'Due date',
    receiptLink: 'Receipt',
    propertyTypes: {
      residential: 'Residential',
      commercial: 'Commercial',
    },
  },
  kn: {
    welcome: 'HalliSetu ಗೆ ಸ್ವಾಗತ',
    propertyId: 'ಆಸ್ತಿ ID',
    village: 'ಗ್ರಾಮ',
    financialYear: 'ಹಣಕಾಸು ವರ್ಷ 2026-27',
    assessed: 'ಒಟ್ಟು ತೆರಿಗೆ',
    paid: 'ಪಾವತಿಸಿದ ಮೊತ್ತ',
    outstanding: 'ಬಾಕಿ ಮೊತ್ತ',
    statusPaid: 'ಪಾವತಿಸಲಾಗಿದೆ',
    statusDue: 'ಶೀಘ್ರದಲ್ಲಿ ಬಾಕಿ',
    statusOverdue: 'ಅವಧಿ ಮೀರಿದೆ',
    propertyDetails: 'ಆಸ್ತಿ ವಿವರಗಳು',
    owner: 'ಮಾಲೀಕರ ಹೆಸರು',
    propertyType: 'ಆಸ್ತಿ ಪ್ರಕಾರ',
    ward: 'ವಾರ್ಡ್',
    taluk: 'ತಾಲೂಕು',
    district: 'ಜಿಲ್ಲೆ',
    area: 'ವಿಸ್ತೀರ್ಣ (ಚ.ಅಡಿ)',
    quickActions: 'ತ್ವರಿತ ಕ್ರಿಯೆಗಳು',
    payTax: 'ತೆರಿಗೆ ಪಾವತಿಸಿ',
    history: 'ಪಾವತಿ ಇತಿಹಾಸ',
    receipt: 'ರಸೀದಿ ಡೌನ್‌ಲೋಡ್',
    correction: 'ಆಸ್ತಿ ತಿದ್ದುಪಡಿ ವಿನಂತಿ',
    help: 'ಸಹಾಯ',
    paymentHistory: 'ಪಾವತಿ ಇತಿಹಾಸ',
    demoLabel: 'ಡೆಮೊ ಡೇಟಾ · ಸಿಮ್ಯುಲೇಟೆಡ್ ಪಾವತಿ',
    comingSoon: 'ಶೀಘ್ರದಲ್ಲಿ',
    noVerification: 'ದಯವಿಟ್ಟು ಮೊದಲು ಆಸ್ತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.',
    noTransactions: 'ವಹಿವಾಟುಗಳಿಲ್ಲ',
    dueDate: 'ಅಂತಿಮ ದಿನಾಂಕ',
    receiptLink: 'ರಸೀದಿ',
    propertyTypes: {
      residential: 'ವಸತಿ',
      commercial: 'ವಾಣಿಜ್ಯ',
    },
  },
  hi: {
    welcome: 'HalliSetu में आपका स्वागत है',
    propertyId: 'संपत्ति ID',
    village: 'गाँव',
    financialYear: 'वित्तीय वर्ष 2026-27',
    assessed: 'कुल कर निर्धारित',
    paid: 'भुगतान की गई राशि',
    outstanding: 'बकाया राशि',
    statusPaid: 'भुगतान हो गया',
    statusDue: 'शीघ्र बाकी',
    statusOverdue: 'अवधि पार',
    propertyDetails: 'संपत्ति विवरण',
    owner: 'मालिक का नाम',
    propertyType: 'संपत्ति प्रकार',
    ward: 'वार्ड',
    taluk: 'तालुक',
    district: 'जिला',
    area: 'क्षेत्रफल (च.फु.)',
    quickActions: 'त्वरित कार्य',
    payTax: 'कर भुगतान करें',
    history: 'भुगतान इतिहास',
    receipt: 'रसीद डाउनलोड',
    correction: 'संपत्ति सुधार अनुरोध',
    help: 'सहायता',
    paymentHistory: 'भुगतान इतिहास',
    demoLabel: 'डेमो डेटा · सिम्युलेटेड भुगतान',
    comingSoon: 'जल्द आ रहा है',
    noVerification: 'कृपया पहले अपनी संपत्ति सत्यापित करें।',
    noTransactions: 'कोई लेनदेन नहीं',
    dueDate: 'अंतिम तिथि',
    receiptLink: 'रसीद',
    propertyTypes: {
      residential: 'आवासीय',
      commercial: 'व्यावसायिक',
    },
  },
}
