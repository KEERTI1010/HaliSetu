import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext.tsx'
import type { Lang } from '../../locales/translations'

interface FaqItem {
  question: string
  answer: string
}

const helpTranslations: Record<Lang, { title: string; items: FaqItem[]; contact: string }> = {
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
      { question: 'ಆಸ್ತಿಯನ್ನು ಹೇಗೆ ಹುಡುಕುವುದು?', answer: 'ಹುಡುಕಾಟ ಪುಟದಲ್ಲಿ ಆಸ್ತಿ ID ನಮೂದಿಸಿ.' },
      { question: 'OTP ಪರಿಶೀಲನೆ?', answer: 'ಡೆಮೊ OTP 123456 ಆಗಿದೆ.' },
      { question: 'ತೆರಿಗೆ ಬಾಕಿಗಳು?', answer: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ ಒಟ್ಟು ತೆರಿಗೆ, ಪಾವತಿಸಿದ ಮತ್ತು ಬಾಕಿ ಮೊತ್ತ ಕಾಣುತ್ತದೆ.' },
      { question: 'ಪಾವತಿಗಳು?', answer: 'ಸಿಮ್ಯುಲೇಟೆಡ್ ಮಾತ್ರ, ನಿಜವಾದ ಹಣವಿಲ್ಲ.' },
      { question: 'ರಸೀದಿಗಳು?', answer: 'ರಸೀದಿ ಪುಟದಿಂದ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ.' },
      { question: 'ತಿದ್ದುಪಡಿಗಳು/ದೂರುಗಳು?', answer: 'ಸಂಬಂಧಿತ ಪುಟಗಳನ್ನು ಬಳಸಿ.' },
    ],
    contact: 'ಡೆಮೊ ಸಂಪರ್ಕ: demo@hallisetu.example (ಕಾಲ್ಪನಿಕ)',
  },
  hi: {
    title: 'सहायता और अक्सर पूछे जाने वाले प्रश्न',
    items: [
      { question: 'संपत्ति कैसे खोजें?', answer: 'खोज पृष्ठ पर संपत्ति ID दर्ज करें।' },
      { question: 'OTP सत्यापन?', answer: 'डेमो OTP 123456 है।' },
      { question: 'कर बकाया?', answer: 'डैशबोर्ड पर निर्धारित कर, भुगतान और बकाया राशि दिखाई देती है।' },
      { question: 'भुगतान?', answer: 'केवल सिम्युलेटेड, कोई असली पैसा नहीं।' },
      { question: 'रसीदें?', answer: 'रसीद पृष्ठ से डाउनलोड करें।' },
      { question: 'सुधार/शिकायतें?', answer: 'संबंधित पृष्ठों का उपयोग करें।' },
    ],
    contact: 'डेमो संपर्क: demo@hallisetu.example (काल्पनिक)',
  },
}

export function HelpFaq() {
  const { lang } = useLanguage()
  const t = helpTranslations[lang]
  const [openItems, setOpenItems] = useState<Set<number>>(new Set())

  const toggleItem = (index: number) => {
    setOpenItems((prev) => {
      const next = new Set(prev)
      if (next.has(index)) {
        next.delete(index)
      } else {
        next.add(index)
      }
      return next
    })
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#2C2C2A] p-4">
      <div className="max-w-2xl mx-auto space-y-4">
        <h1 className="text-2xl font-semibold">{t.title}</h1>
        <div className="rounded-2xl border border-[#D3D1C7] bg-white px-5 py-2 text-sm">
          {t.items.map((item, index) => {
            const isOpen = openItems.has(index)
            const buttonId = `help-faq-button-${index}`
            const panelId = `help-faq-panel-${index}`
            return (
              <div key={item.question} className="border-b border-[#D3D1C7] last:border-b-0">
                <h2>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(index)}
                    className="flex min-h-12 w-full items-center justify-between gap-3 rounded-md py-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-[#A65E00]"
                  >
                    <span className="font-semibold">{item.question}</span>
                    {isOpen ? (
                      <ChevronUp size={18} className="shrink-0" aria-hidden="true" />
                    ) : (
                      <ChevronDown size={18} className="shrink-0" aria-hidden="true" />
                    )}
                  </button>
                </h2>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows,visibility] duration-300 ease-in-out ${
                    isOpen
                      ? 'visible [grid-template-rows:1fr]'
                      : 'invisible [grid-template-rows:0fr] [transition-delay:0ms,300ms]'
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="pb-4">{item.answer}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        <p className="text-xs text-[#5F5E5A]">{t.contact}</p>
      </div>
    </div>
  )
}
