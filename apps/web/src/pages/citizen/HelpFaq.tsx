import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext.tsx'
import { helpTranslations } from '../../locales/citizenPageTranslations'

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
