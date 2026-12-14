import type { Lang } from './translations'

export const receiptTranslations: Record<Lang, {
  subtitle: string
  receiptNo: string
  transactionId: string
  propertyId: string
  owner: string
  amount: string
  method: string
  date: string
  financialYear: string
  status: string
  statusPaid: string
  disclaimer: string
  downloadPdf: string
  back: string
  notFound: string
  demoPayment: string
  methods: {
    upi: string
    card: string
    netBanking: string
    wallet: string
  }
}> = {
  en: {
    subtitle: 'Demo Receipt — Not an official government receipt',
    receiptNo: 'Receipt No',
    transactionId: 'Transaction ID',
    propertyId: 'Property ID',
    owner: 'Owner',
    amount: 'Amount',
    method: 'Method',
    date: 'Date',
    financialYear: 'Financial Year',
    status: 'Status',
    statusPaid: 'Paid',
    disclaimer: 'Demo data · Simulated payment',
    downloadPdf: 'Download PDF',
    back: 'Back',
    notFound: 'Receipt not found.',
    demoPayment: 'Demo Payment',
    methods: {
      upi: 'UPI (Demo)',
      card: 'Card (Demo)',
      netBanking: 'Net Banking (Demo)',
      wallet: 'Wallet (Demo)',
    },
  },
  kn: {
    subtitle: 'ಡೆಮೊ ರಸೀದಿ — ಇದು ಅಧಿಕೃತ ಸರ್ಕಾರಿ ರಸೀದಿಯಲ್ಲ',
    receiptNo: 'ರಸೀದಿ ಸಂಖ್ಯೆ',
    transactionId: 'ವಹಿವಾಟು ID',
    propertyId: 'ಆಸ್ತಿ ID',
    owner: 'ಮಾಲೀಕರು',
    amount: 'ಮೊತ್ತ',
    method: 'ಪಾವತಿ ವಿಧಾನ',
    date: 'ದಿನಾಂಕ',
    financialYear: 'ಹಣಕಾಸು ವರ್ಷ',
    status: 'ಸ್ಥಿತಿ',
    statusPaid: 'ಪಾವತಿಸಲಾಗಿದೆ',
    disclaimer: 'ಡೆಮೊ ಡೇಟಾ · ಸಿಮ್ಯುಲೇಟೆಡ್ ಪಾವತಿ',
    downloadPdf: 'PDF ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ',
    back: 'ಹಿಂದೆ',
    notFound: 'ರಸೀದಿ ಕಂಡುಬಂದಿಲ್ಲ.',
    demoPayment: 'ಡೆಮೊ ಪಾವತಿ',
    methods: {
      upi: 'UPI (ಡೆಮೊ)',
      card: 'ಕಾರ್ಡ್ (ಡೆಮೊ)',
      netBanking: 'ನೆಟ್ ಬ್ಯಾಂಕಿಂಗ್ (ಡೆಮೊ)',
      wallet: 'ವ್ಯಾಲೆಟ್ (ಡೆಮೊ)',
    },
  },
  hi: {
    subtitle: 'डेमो रसीद — यह कोई आधिकारिक सरकारी रसीद नहीं है',
    receiptNo: 'रसीद संख्या',
    transactionId: 'लेनदेन ID',
    propertyId: 'संपत्ति ID',
    owner: 'मालिक',
    amount: 'राशि',
    method: 'भुगतान विधि',
    date: 'दिनांक',
    financialYear: 'वित्तीय वर्ष',
    status: 'स्थिति',
    statusPaid: 'भुगतान हो गया',
    disclaimer: 'डेमो डेटा · सिम्युलेटेड भुगतान',
    downloadPdf: 'PDF डाउनलोड करें',
    back: 'वापस',
    notFound: 'रसीद नहीं मिली।',
    demoPayment: 'डेमो भुगतान',
    methods: {
      upi: 'UPI (डेमो)',
      card: 'कार्ड (डेमो)',
      netBanking: 'नेट बैंकिंग (डेमो)',
      wallet: 'वॉलेट (डेमो)',
    },
  },
}

export const correctionTranslations: Record<Lang, {
  title: string
  propertyLabel: string
  categoryLabel: string
  categories: {
    owner: string
    address: string
    propertyType: string
    area: string
    other: string
  }
  changeLabel: string
  changePlaceholder: string
  reasonLabel: string
  reasonPlaceholder: string
  submit: string
  requestIdLabel: string
  successStatus: string
}> = {
  en: {
    title: 'Property Correction Request',
    propertyLabel: 'Property',
    categoryLabel: 'Correction category',
    categories: {
      owner: 'Owner details',
      address: 'Address',
      propertyType: 'Property type',
      area: 'Area',
      other: 'Other',
    },
    changeLabel: 'Requested correction',
    changePlaceholder: 'Describe the correction you are requesting',
    reasonLabel: 'Reason',
    reasonPlaceholder: 'Why is this correction needed?',
    submit: 'Submit Request',
    requestIdLabel: 'Request ID',
    successStatus: 'Pending Review',
  },
  kn: {
    title: 'ಆಸ್ತಿ ತಿದ್ದುಪಡಿ ವಿನಂತಿ',
    propertyLabel: 'ಆಸ್ತಿ',
    categoryLabel: 'ತಿದ್ದುಪಡಿ ವಿಭಾಗ',
    categories: {
      owner: 'ಮಾಲೀಕರ ವಿವರಗಳು',
      address: 'ವಿಳಾಸ',
      propertyType: 'ಆಸ್ತಿ ಪ್ರಕಾರ',
      area: 'ವಿಸ್ತೀರ್ಣ',
      other: 'ಇತರೆ',
    },
    changeLabel: 'ವಿನಂತಿಸಿದ ತಿದ್ದುಪಡಿ',
    changePlaceholder: 'ನೀವು ವಿನಂತಿಸುತ್ತಿರುವ ತಿದ್ದುಪಡಿಯನ್ನು ವಿವರಿಸಿ',
    reasonLabel: 'ಕಾರಣ',
    reasonPlaceholder: 'ಈ ತಿದ್ದುಪಡಿ ಏಕೆ ಬೇಕು?',
    submit: 'ವಿನಂತಿಯನ್ನು ಸಲ್ಲಿಸಿ',
    requestIdLabel: 'ವಿನಂತಿ ID',
    successStatus: 'ಪರಿಶೀಲನೆ ಬಾಕಿ ಇದೆ',
  },
  hi: {
    title: 'संपत्ति सुधार अनुरोध',
    propertyLabel: 'संपत्ति',
    categoryLabel: 'सुधार श्रेणी',
    categories: {
      owner: 'मालिक विवरण',
      address: 'पता',
      propertyType: 'संपत्ति प्रकार',
      area: 'क्षेत्रफल',
      other: 'अन्य',
    },
    changeLabel: 'अनुरोधित सुधार',
    changePlaceholder: 'आप जिस सुधार का अनुरोध कर रहे हैं, उसका वर्णन करें',
    reasonLabel: 'कारण',
    reasonPlaceholder: 'इस सुधार की आवश्यकता क्यों है?',
    submit: 'अनुरोध जमा करें',
    requestIdLabel: 'अनुरोध ID',
    successStatus: 'समीक्षा लंबित है',
  },
}

export interface FaqItem {
  question: string
  answer: string
}

export const helpTranslations: Record<Lang, {
  title: string
  items: FaqItem[]
  contact: string
}> = {
  en: {
    title: 'Help & FAQ',
    items: [
      { question: 'How to find property?', answer: 'Enter Property ID on lookup page.' },
      { question: 'OTP verification?', answer: 'Demo OTP is 123456.' },
      { question: 'Tax dues?', answer: 'Dashboard shows assessed, paid, outstanding.' },
      { question: 'Payments?', answer: 'Simulated only, no real money.' },
      { question: 'Receipts?', answer: 'Download from receipt page.' },
      { question: 'Corrections/Complaints?', answer: 'Use respective pages.' },
    ],
    contact: 'Demo contact: demo@hallisetu.example (fictional)',
  },
  kn: {
    title: 'ಸಹಾಯ ಮತ್ತು ಆಗಾಗ ಕೇಳುವ ಪ್ರಶ್ನೆಗಳು',
    items: [
      { question: 'ಆಸ್ತಿಯನ್ನು ಹೇಗೆ ಹುಡುಕುವುದು?', answer: 'ಹುಡುಕಾಟ ಪುಟದಲ್ಲಿ ನಿಮ್ಮ ಆಸ್ತಿ ID ಅನ್ನು ನಮೂದಿಸಿ.' },
      { question: 'OTP ಪರಿಶೀಲನೆ?', answer: 'ಡೆಮೊ OTP 123456 ಆಗಿದೆ.' },
      { question: 'ತೆರಿಗೆ ಬಾಕಿಗಳು?', answer: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ ಒಟ್ಟು ತೆರಿಗೆ, ಪಾವತಿಸಿದ ಮತ್ತು ಬಾಕಿ ಮೊತ್ತ ಕಾಣುತ್ತದೆ.' },
      { question: 'ಪಾವತಿಗಳು?', answer: 'ಇದು ಕೇವಲ ಸಿಮ್ಯುಲೇಟೆಡ್ ಪಾವತಿ; ನಿಜವಾದ ಹಣ ಬಳಸಲಾಗುವುದಿಲ್ಲ.' },
      { question: 'ರಸೀದಿಗಳು?', answer: 'ರಸೀದಿ ಪುಟದಿಂದ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ.' },
      { question: 'ತಿದ್ದುಪಡಿಗಳು/ದೂರುಗಳು?', answer: 'ದಯವಿಟ್ಟು ಸಂಬಂಧಿತ ಪುಟವನ್ನು ಬಳಸಿ.' },
    ],
    contact: 'ಡೆಮೊ ಸಂಪರ್ಕ: demo@hallisetu.example (ಕಾಲ್ಪನಿಕ)',
  },
  hi: {
    title: 'सहायता और अक्सर पूछे जाने वाले प्रश्न',
    items: [
      { question: 'संपत्ति कैसे खोजें?', answer: 'खोज पृष्ठ पर संपत्ति ID दर्ज करें।' },
      { question: 'OTP सत्यापन?', answer: 'डेमो OTP 123456 है।' },
      { question: 'कर बकाया?', answer: 'डैशबोर्ड पर निर्धारित कर, भुगतान और बकाया राशि दिखाई देती है।' },
      { question: 'भुगतान?', answer: 'यह केवल सिम्युलेटेड भुगतान है; कोई असली पैसा नहीं लिया जाता।' },
      { question: 'रसीदें?', answer: 'रसीद पृष्ठ से डाउनलोड करें।' },
      { question: 'सुधार/शिकायतें?', answer: 'कृपया संबंधित पृष्ठ का उपयोग करें।' },
    ],
    contact: 'डेमो संपर्क: demo@hallisetu.example (काल्पनिक)',
  },
}
