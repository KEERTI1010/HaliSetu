export type Lang = 'en' | 'kn'

export const translations = {
  en: {
    nav: { home: 'Home', services: 'Services', howItWorks: 'How it works', about: 'About' },
    findProperty: 'Find My Property',
    exploreServices: 'Explore Services',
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
} as const
