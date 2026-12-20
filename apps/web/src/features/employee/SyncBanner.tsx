import { useState } from 'react'
import { Wifi, WifiOff } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext.tsx'
import { employeeTranslations } from '../../locales/employeeTranslations'

export function SyncBanner() {
  // Simulated connection state for the demo only — no real syncing happens.
  const [online, setOnline] = useState(false)
  const { lang } = useLanguage()
  const t = employeeTranslations[lang]

  return (
    <div className={`border-b border-[#D3D1C7] ${online ? 'bg-[#E1F5EE]' : 'bg-[#FDF6E9]'}`}>
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-2">
        <div className="flex items-start gap-2">
          {online ? (
            <Wifi size={18} className="mt-0.5 shrink-0 text-[#0F6E56]" aria-hidden="true" />
          ) : (
            <WifiOff size={18} className="mt-0.5 shrink-0 text-[#A65E00]" aria-hidden="true" />
          )}
          <p className="text-sm">
            <span className="font-semibold">{online ? t.sync.onlineLabel : t.sync.offlineLabel}</span>
            <span className="text-[#5F5E5A]">
              {' '}
              · {t.sync.lastSyncedPrefix}
              {online ? 'just now (simulated)' : t.sync.lastSynced}.{' '}
              {t.sync.note}
            </span>
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOnline((v) => !v)}
          className="min-h-12 shrink-0 rounded-full border border-[#D3D1C7] bg-white px-3 text-sm font-medium text-[#0F6E56]"
        >
          {online ? t.sync.simulateOffline : t.sync.simulateOnline}
        </button>
      </div>
    </div>
  )
}
