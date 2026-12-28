export type Lang = 'en' | 'kn' | 'hi'

export const langLabels: Record<Lang, string> = {
  en: 'EN',
  kn: 'ಕನ್ನಡ',
  hi: 'हिन्दी',
}

export const translations = {
  en: {
    nav: { home: 'Home', services: 'Services', howItWorks: 'How it works', about: 'About' },
    findProperty: 'Find My Property',
    exploreServices: 'Explore Services',
    getStarted: 'Get Started',
    demoAccessTitle: 'Demo Access',
    demoAccessNote: 'This is a simulated access. No real authentication is performed.',
    demoAccessPrompt: 'Who are you?',
    accessCitizen: 'Citizen',
    accessEmployee: 'Employee',
    accessAdmin: 'Admin',
    billCollector: 'Bill Collector',
    supervisor: 'Supervisor',
    selectRole: 'Select your role',
    continue: 'Continue',
    backToHome: 'Back to Home',
    heroTitle: 'Easier property tax services for your Gram Panchayat',
    heroDesc:
      'HalliSetu helps citizens find property records, review dues, view payment history and access digital receipts — all in one place.',
    quickServices: 'Quick services',
    qs1: 'Find property and view tax dues',
    qs2: 'View payment history',
    qs3: 'Access digital receipts',
    qs4: 'Request property corrections',
    howItWorks: 'How it works',
    step1: 'Find your property',
    step2: 'Verify your identity',
    step3: 'Review outstanding dues',
    step4: 'Complete a simulated payment and view the receipt',
    about: 'About HalliSetu',
    aboutText:
      'HalliSetu supports citizens and Panchayat staff with a simple, transparent digital experience for property tax management. This is a demo environment with fictional data.',
    demoNotice: 'Demo environment — payments are simulated.',
    footerLinks: 'Links',
  },
  kn: {
    nav: { home: 'ಮುಖಪುಟ', services: 'ಸೇವೆಗಳು', howItWorks: 'ಹೇಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ', about: 'ನಮ್ಮ ಬಗ್ಗೆ' },
    findProperty: 'ನನ್ನ ಆಸ್ತಿ ಹುಡುಕಿ',
    exploreServices: 'ಸೇವೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ',
    getStarted: 'ಪ್ರಾರಂಭಿಸಿ',
    demoAccessTitle: 'ಡೆಮೋ ಪ್ರವೇಶ',
    demoAccessNote: 'ಇದು ಸಿಮ್ಯುಲೇಶನ್ ಪ್ರವೇಶ. ನಿಜವಾದ ಲಾಗಿನ್ ನಡೆಯುವುದಿಲ್ಲ.',
    demoAccessPrompt: 'ನೀವು ಯಾರು?',
    accessCitizen: 'ನಾಗರಕತ್ತಿಗೊಳಿ',
    accessEmployee: 'ಉದ್ಯೋಗಿ',
    accessAdmin: 'ಪ್ರಶಾಸಕ',
    billCollector: 'ಬಿಲ್ಲ್ ಕಲೆಕ್ಟರ್',
    supervisor: 'ಸಂಪಾಲಕ',
    selectRole: 'ನಿಮ್ಚು ಆಯ್ಕೆಮಾಡಿ',
    continue: 'ಮುಂದುವರೆಯಿರಿ',
    backToHome: 'ಮುಖ ಪುಟಕ್ಕೆ ಹಿಂದಕ್ಕೆ',
    heroTitle: 'ನಿಮ್ಮ ಗ್ರಾಮ ಪಂಚಾಯತ್‌ಗೆ ಸುಲಭ ಆಸ್ತಿ ತೆರಿಗೆ ಸೇವೆಗಳು',
    heroDesc:
      'HalliSetu ನಾಗರಿಕರಿಗೆ ಆಸ್ತಿ ದಾಖಲೆಗಳನ್ನು ಹುಡುಕಲು, ಬಾಕಿಯನ್ನು ಪರಿಶೀಲಿಸಲು, ಪಾವತಿ ಇತಿಹಾಸವನ್ನು ವೀಕ್ಷಿಸಲು ಮತ್ತು ಡಿಜಿಟಲ್ ರಸೀದಿಗಳನ್ನು ಪಡೆಯಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.',
    quickServices: 'ತ್ವರಿತ ಸೇವೆಗಳು',
    qs1: 'ಆಸ್ತಿ ಹುಡುಕಿ ಮತ್ತು ತೆರಿಗೆ ಬಾಕಿ ವೀಕ್ಷಿಸಿ',
    qs2: 'ಪಾವತಿ ಇತಿಹಾಸ ವೀಕ್ಷಿಸಿ',
    qs3: 'ಡಿಜಿಟಲ್ ರಸೀದಿಗಳನ್ನು ಪ್ರವೇಶಿಸಿ',
    qs4: 'ಆಸ್ತಿ ತಿದ್ದುಪಡಿಗಳನ್ನು ವಿನಂತಿಸಿ',
    howItWorks: 'ಹೇಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ',
    step1: 'ನಿಮ್ಮ ಆಸ್ತಿಯನ್ನು ಹುಡುಕಿ',
    step2: 'ನಿಮ್ಮ ಗುರುತನ್ನು ಪರಿಶೀಲಿಸಿ',
    step3: 'ಬಾಕಿಯನ್ನು ಪರಿಶೀಲಿಸಿ',
    step4: 'ಸಿಮ್ಯುಲೇಟೆಡ್ ಪಾವತಿ ಮಾಡಿ ರಸೀದಿ ವೀಕ್ಷಿಸಿ',
    about: 'HalliSetu ಬಗ್ಗೆ',
    aboutText:
      'HalliSetu ನಾಗರಿಕರು ಮತ್ತು ಪಂಚಾಯತ್ ಸಿಬ್ಬಂದಿಗೆ ಆಸ್ತಿ ತೆರಿಗೆ ನಿರ್ವಹಣೆಗೆ ಸರಳ, ಪಾರದರ್ಶಕ ಡಿಜಿಟಲ್ ಅನುಭವವನ್ನು ಒದಗಿಸುತ್ತದೆ. ಇದು ಕಾಲ್ಪನಿಕ ಡೇಟಾ ಹೊಂದಿರುವ ಡೆಮೊ ಪರಿಸರ.',
    demoNotice: 'ಡೆಮೊ ಪರಿಸರ — ಪಾವತಿಗಳು ಸಿಮ್ಯುಲೇಟೆಡ್.',
    footerLinks: 'ಲಿಂಕ್‌ಗಳು',
  },
  hi: {
    nav: { home: 'मुखपृष्ठ', services: 'सेवाएँ', howItWorks: 'कैसे काम करता है', about: 'हमारे बारे में' },
    findProperty: 'मेरी संपत्ति खोजें',
    exploreServices: 'सेवाएँ देखें',
    getStarted: 'शुरू करें',
    demoAccessTitle: 'डेमो पहुँच',
    demoAccessNote: 'यह सिमुलेशन पहुँच है। कोई वास्तविक लॉगिन नहीं चल रहा है।',
    demoAccessPrompt: 'आप कौन हैं?',
    accessCitizen: 'नागरिक',
    accessEmployee: 'उद्योगी',
    accessAdmin: 'प्रशासक',
    billCollector: 'बिल कलेक्टर',
    supervisor: 'सुपरवाइजर',
    selectRole: 'भूमिका चुनें',
    continue: 'आगे बढ़ें',
    backToHome: 'होम पृष्ठ',
    heroTitle: 'आपकी ग्राम पंचायत के लिए आसान संपत्ति कर सेवाएँ',
    heroDesc:
      'HalliSetu नागरिकों को संपत्ति रिकॉर्ड खोजने, बकाया देखने, भुगतान इतिहास देखने और डिजिटल रसीदें पाने में मदद करता है।',
    quickServices: 'त्वरित सेवाएँ',
    qs1: 'संपत्ति खोजें और कर बकाया देखें',
    qs2: 'भुगतान इतिहास देखें',
    qs3: 'डिजिटल रसीदें प्राप्त करें',
    qs4: 'संपत्ति सुधार अनुरोध करें',
    howItWorks: 'कैसे काम करता है',
    step1: 'अपनी संपत्ति खोजें',
    step2: 'अपनी पहचान सत्यापित करें',
    step3: 'बकाया राशि देखें',
    step4: 'सिम्युलेटेड भुगतान करें और रसीद देखें',
    about: 'HalliSetu के बारे में',
    aboutText:
      'HalliSetu नागरिकों और पंचायत स्टाफ को संपत्ति कर प्रबंधन के लिए सरल, पारदर्शी डिजिटल अनुभव प्रदान करता है। यह काल्पनिक डेटा वाला डेमो परिवेश है।',
    demoNotice: 'डेमो परिवेश — भुगतान सिम्युलेटेड हैं।',
    footerLinks: 'लिंक',
  },
} as const

export const localeByLang: Record<Lang, string> = {
  en: 'en-IN',
  kn: 'kn-IN',
  hi: 'hi-IN',
}

// Formats an ISO date (or datetime) for the selected language.
// Date-only values (YYYY-MM-DD) are shown without a time.
export function formatDateForLang(value: string, lang: Lang): string {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  const isDateOnly = /^\d{4}-\d{2}-\d{2}$/.test(value)
  return new Intl.DateTimeFormat(
    localeByLang[lang],
    isDateOnly
      ? { day: 'numeric', month: 'short', year: 'numeric' }
      : { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' },
  ).format(date)
}
