import type { Lang } from './translations'

export const lookupTranslations: Record<Lang, {
  title: string
  description: string
  propertyIdPlaceholder: string
  lookup: string
  lookingUp: string
  propertyNotFound: string
  sendDemoOtp: string
  demoOtpHint: string
  otpPlaceholder: string
  verifyOtp: string
  demoOtpNote: string
  otpLocked: string
  otpExpired: string
  incorrectOtp: (attemptsLeft: number) => string
  tooManyAttempts: string
}> = {
  en: {
    title: 'Find My Property',
    description: 'Enter your Property ID. Example: HS-DEMO-1001',
    propertyIdPlaceholder: 'Property ID',
    lookup: 'Lookup',
    lookingUp: 'Looking up...',
    propertyNotFound: 'Property not found. Try HS-DEMO-1001',
    sendDemoOtp: 'Send Demo OTP',
    demoOtpHint: 'DEMO: OTP is 123456. No SMS is sent.',
    otpPlaceholder: '6-digit OTP',
    verifyOtp: 'Verify OTP',
    demoOtpNote: 'DEMO OTP: 123456',
    otpLocked: 'Locked. Try later.',
    otpExpired: 'OTP expired.',
    incorrectOtp: (attemptsLeft) => `Incorrect OTP. Attempts left: ${attemptsLeft}`,
    tooManyAttempts: 'Too many attempts. Locked for 15 minutes.',
  },
  kn: {
    title: 'ನನ್ನ ಆಸ್ತಿ ಹುಡುಕಿ',
    description: 'ನಿಮ್ಮ ಆಸ್ತಿ ID ಅನ್ನು ನಮೂದಿಸಿ. ಉದಾಹರಣೆ: HS-DEMO-1001',
    propertyIdPlaceholder: 'ಆಸ್ತಿ ID',
    lookup: 'ಹುಡುಕಿ',
    lookingUp: 'ಹುಡುಕುತೋಡಿರುತ್ತಿದೆ...',
    propertyNotFound: 'ಆಸ್ತಿ ಪತ್ರ ಕಂಡುಬಂದಿಲ್ಲ. HS-DEMO-1001 ಪ್ರಯತ್ನಿಸಿ',
    sendDemoOtp: 'ಡೆಮೊ OTP ಕಳುಹಿಸಿ',
    demoOtpHint: 'DEMO: OTP 123456. SMS ಒಂದೇ ಒಂದು ಕಳುಹಿಸಲಾಗುವುದಿಲ್ಲ.',
    otpPlaceholder: '6-ಅಂಕೆಯ OTP',
    verifyOtp: 'OTP ಪರಿಶೀಲಿಸಿ',
    demoOtpNote: 'DEMO OTP: 123456',
    otpLocked: 'ನಿರೋಧನೆ. ನಂತರ ಪ್ರಯತ್ನಿಸಿ.',
    otpExpired: 'OTP ಅವಧಿ ಮುಗಿದಿದೆ.',
    incorrectOtp: (attemptsLeft) => `ತಪ್ಪಾದ OTP. ಮೀಸಲ ಪ್ರಯತ್ನಗಳು: ${attemptsLeft}`,
    tooManyAttempts: 'ಹೆಚ್ಚು ಪ್ರಯತ್ನಗಳು. 15 ನಿಮಿಷ ನಿರೋಧ.',
  },
  hi: {
    title: 'मेरी संपत्ति खोजें',
    description: 'अपनी संपत्ति ID दर्ज करें। उदाहरण: HS-DEMO-1001',
    propertyIdPlaceholder: 'संपत्ति ID',
    lookup: 'खोजें',
    lookingUp: 'खोज रहा है...',
    propertyNotFound: 'संपत्ति नहीं मिली। HS-DEMO-1001 आज़माएँ',
    sendDemoOtp: 'डेमो OTP भेजें',
    demoOtpHint: 'DEMO: OTP 123456। कोई SMS नहीं भेजा जाता।',
    otpPlaceholder: '6-अंकों का OTP',
    verifyOtp: 'OTP सत्यापित करें',
    demoOtpNote: 'DEMO OTP: 123456',
    otpLocked: 'लॉक है। बाद में प्रयास करें।',
    otpExpired: 'OTP समाप्त हो गया।',
    incorrectOtp: (attemptsLeft) => `गलत OTP। बाकी प्रयास: ${attemptsLeft}`,
    tooManyAttempts: 'बहुत सारे प्रयास। 15 मिनट लॉक।',
  },
}

export const paymentReviewTranslations: Record<Lang, {
  title: string
  totalAssessed: string
  previouslyPaid: string
  payable: string
  paymentMethod: string
  methodDemoUpi: string
  methodDemoCard: string
  demoNote: string
  confirm: string
  processing: string
  statusFullyPaid: string
  statusPartiallyPaid: string
  statusUnpaid: string
}> = {
  en: {
    title: 'Payment Review',
    totalAssessed: 'Total Assessed',
    previouslyPaid: 'Previously Paid',
    payable: 'Payable',
    paymentMethod: 'Payment Method',
    methodDemoUpi: 'Demo UPI',
    methodDemoCard: 'Demo Card',
    demoNote: 'Demo data · Simulated payment. No real money transferred.',
    confirm: 'Confirm Payment',
    processing: 'Processing...',
    statusFullyPaid: 'Fully Paid',
    statusPartiallyPaid: 'Partially Paid',
    statusUnpaid: 'Unpaid',
  },
  kn: {
    title: 'ಪಾವತಿ ಪರಿಶೀಲನೆ',
    totalAssessed: 'ಒಟ್ಟು ತೆರಿಗೆ',
    previouslyPaid: 'ಮೊದಲುಗಾಗೆ ಪಾವತಿಸಲಾಗಿದೆ',
    payable: 'ಪಾವತಿ ಮೊತ್ತ',
    paymentMethod: 'ಪಾವತಿ ವಿಧಾನ',
    methodDemoUpi: 'ಡೆಮೊ UPI',
    methodDemoCard: 'ಡೆಮೊ ಕಾರ್ಡ್',
    demoNote: 'ಡೆಮೊ ಡೇಟಾ · ಸಿಮ್ಯುಲೇಟೆಡ್ ಪಾವತಿ. ನಿಜವಾದ ಹಣ ಬದಲಾಗುವುದಿಲ್ಲ.',
    confirm: 'ಪಾವತಿ ದೃಢೀಕರಿಸಿ',
    processing: 'ಪಾವತಿ ಪ್ರಕ್ರಿಯೆಯಾಗುತ್ತಿದೆ...',
    statusFullyPaid: 'ಪೂರ್ಣ ಪಾವತಿ',
    statusPartiallyPaid: 'ಭಾಗವಾಗಿ ಪಾವತಿ',
    statusUnpaid: 'ಅಪಾವತಿ',
  },
  hi: {
    title: 'भुगतान समीक्षा',
    totalAssessed: 'कुल कर निर्धारित',
    previouslyPaid: 'पहले भुगतान हुआ',
    payable: 'देय राशि',
    paymentMethod: 'भुगतान विधि',
    methodDemoUpi: 'डेमो UPI',
    methodDemoCard: 'डेमो कार्ड',
    demoNote: 'डेमो डेटा · सिम्युलेटेड भुगतान। कोई असली पैसा बदला जाता है।',
    confirm: 'भुगतान की पुष्टि करें',
    processing: 'भुगतान प्रक्रिया हो रही है...',
    statusFullyPaid: 'पूर्ण भुगतान',
    statusPartiallyPaid: 'आंशिक भुगतान',
    statusUnpaid: 'अभी भुगतान',
  },
}

export const paymentSuccessTranslations: Record<Lang, {
  title: string
  transactionId: string
  propertyId: string
  amount: string
  method: string
  date: string
  financialYear: string
  demoNote: string
  viewReceipt: string
  backToDashboard: string
}> = {
  en: {
    title: 'Payment Successful',
    transactionId: 'Transaction ID',
    propertyId: 'Property ID',
    amount: 'Amount',
    method: 'Method',
    date: 'Date',
    financialYear: 'Financial Year',
    demoNote: 'Demo data · Simulated payment',
    viewReceipt: 'View Receipt',
    backToDashboard: 'Back to Dashboard',
  },
  kn: {
    title: 'ಪಾವತಿ ಯವಚಿನ',
    transactionId: 'ವಹಿವಾಟು ID',
    propertyId: 'ಆಸ್ತಿ ID',
    amount: 'ಮೊತ್ತ',
    method: 'ವಿಧಾನ',
    date: 'ದಿನಾಂಕ',
    financialYear: 'ಹಣಕಾಸು ವರ್ಷ',
    demoNote: 'ಡೆಮೊ ಡೇಟಾ · ಸಿಮ್ಯುಲೇಟೆಡ್ ಪಾವತಿ',
    viewReceipt: 'ರಸೀದಿ ನೋಡಿ',
    backToDashboard: 'ಡಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹಿಂದೆ',
  },
  hi: {
    title: 'भुगतान सफल',
    transactionId: 'लेनदेन ID',
    propertyId: 'संपत्ति ID',
    amount: 'राशि',
    method: 'विधि',
    date: 'दिनांक',
    financialYear: 'वित्तीय वर्ष',
    demoNote: 'डेमो डेटा · सिम्युलेटेड भुगतान',
    viewReceipt: 'रसीद देखें',
    backToDashboard: 'डैशबोर्ड पर वापस',
  },
}

export const notificationsTranslations: Record<Lang, {
  title: string
  markAllRead: string
  noNotifications: string
  markAsRead: string
}> = {
  en: {
    title: 'Notifications',
    markAllRead: 'Mark all read',
    noNotifications: 'No notifications',
    markAsRead: 'Mark as read',
  },
  kn: {
    title: 'ಅನುಗತ್ಯಗಳು',
    markAllRead: 'ಎಲ್ಲವನ್ನೂ ಓದಿದ ಎಂದು ಕಾಣಿಸಿ',
    noNotifications: 'ಯಾವುದೇ ಅನುಗತ್ಯಗಳಿಲ್ಲ',
    markAsRead: 'ಓದಿಸಿ',
  },
  hi: {
    title: 'सूचनाएँ',
    markAllRead: 'सभी को पढ़ा हुआ करें',
    noNotifications: 'कोई सूचना नहीं',
    markAsRead: 'पढ़ें',
  },
}

export const myPropertiesTranslations: Record<Lang, {
  title: string
  openDashboard: string
}> = {
  en: {
    title: 'My Properties',
    openDashboard: 'Open Dashboard',
  },
  kn: {
    title: 'ನನ್ನ ಆಸ್ತಿಗಳು',
    openDashboard: 'ಡಾಶ್‌ಬೋರ್ಡ್ ತೆರೆಯಿರಿ',
  },
  hi: {
    title: 'मेरी संपत्तियाँ',
    openDashboard: 'डैशबोर्ड खोलें',
  },
}

export const complaintsTranslations: Record<Lang, {
  title: string
  categoryGeneral: string
  categoryProperty: string
  categoryPayment: string
  categoryOther: string
  subject: string
  description: string
  register: string
  submittedComplaints: string
  statusSubmitted: string
  requestIdLabel: string
  noComplaints: string
}> = {
  en: {
    title: 'Complaints',
    categoryGeneral: 'General',
    categoryProperty: 'Property',
    categoryPayment: 'Payment',
    categoryOther: 'Other',
    subject: 'Subject',
    description: 'Description',
    register: 'Register Complaint',
    submittedComplaints: 'Submitted Complaints',
    statusSubmitted: 'Submitted',
    requestIdLabel: 'Request ID',
    noComplaints: 'No complaints',
  },
  kn: {
    title: 'ದೂರುಗಳು',
    categoryGeneral: 'ಸಾಮಾನ್ಯ',
    categoryProperty: 'ಆಸ್ತಿ',
    categoryPayment: 'ಪಾವತಿ',
    categoryOther: 'ಇತರೆ',
    subject: 'ವಿಷಯ',
    description: 'ವಿವರಣೆ',
    register: 'ದೂರು ನೋಂದಾಯಿಸಿ',
    submittedComplaints: 'ನೋಂದಾಯಿಸಿದ ದೂರುಗಳು',
    statusSubmitted: 'ನೋಂದಾಯಿಸಲಾಗಿದೆ',
    requestIdLabel: 'ವಿನಂತಿ ID',
    noComplaints: 'ಯಾವುದೇ ದೂರುಗಳು ಇಲ್ಲ',
  },
  hi: {
    title: 'शिकायतें',
    categoryGeneral: 'सामान्य',
    categoryProperty: 'संपत्ति',
    categoryPayment: 'भुगतान',
    categoryOther: 'अन्य',
    subject: 'विषय',
    description: 'विवरण',
    register: 'शिकायत दर्ज करें',
    submittedComplaints: 'दर्ज की गई शिकायतें',
    statusSubmitted: 'दर्ज हो गया',
    requestIdLabel: 'अनुरोध ID',
    noComplaints: 'कोई शिकायत नहीं',
  },
}

export const assistedPaymentTranslations: Record<Lang, {
  title: string
  outstanding: string
  reasonPlaceholder: string
  requestAssistance: string
  requestIdLabel: string
  requestedStatus: string
  demoNote: string
}> = {
  en: {
    title: 'Assisted Payment Request',
    outstanding: 'Remaining Amount',
    reasonPlaceholder: 'Reason for assistance',
    requestAssistance: 'Request Assistance',
    requestIdLabel: 'Request ID',
    requestedStatus: 'Requested',
    demoNote: 'Demo data · Simulated payment. Tax is not marked paid.',
  },
  kn: {
    title: 'ಸಹಾಯ ಪಾವತಿ ವಿನಂತಿ',
    outstanding: 'ಉಳಿಯುವ ಮೊತ್ತ',
    reasonPlaceholder: 'ಸಹಾಯಕ್ಕಾಗಿ ಕಾರಣ',
    requestAssistance: 'ಸಹಾಯ ವಿನಂತಿ ಸಲ್ಲಿಸಿ',
    requestIdLabel: 'ವಿನಂತಿ ID',
    requestedStatus: 'ವಿನಂತಿ ಸಲ್ಲಿಸಲಾಗುತ್ತದೆ',
    demoNote: 'ಡೆಮೊ ಡೇಟಾ · ಸಿಮ್ಯುಲೇಟೆಡ್ ಪಾವತಿ. ತೆರಿಗೆ ಪಾವತಿ ಎಂದು ಅಭಿಪ್ರಾಯ ಬದಲಾಗುವುದಿಲ್ಲ.',
  },
  hi: {
    title: 'सहायता भुगतान अनुरोध',
    outstanding: 'शेष राशि',
    reasonPlaceholder: 'सहायता के लिए कारण',
    requestAssistance: 'सहायता अनुरोध करें',
    requestIdLabel: 'अनुरोध ID',
    requestedStatus: 'अनुरोध सबमिट हुआ',
    demoNote: 'डेमो डेटा · सिम्युलेटेड भुगतान। कर अभी भुगतान नहीं हुआ।',
  },
}
