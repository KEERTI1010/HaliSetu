import { mockProperties } from '../citizen/mockProperties'
import { useLanguage } from '../../context/LanguageContext'
import { employeeTranslations } from '../../locales/employeeTranslations'
import { generatePropertyQrDataUrl } from './propertyQr'
import { Download, Printer } from 'lucide-react'

export function PropertyQrGenerator() {
  const { lang } = useLanguage()
  const t = employeeTranslations[lang]

  const downloadQr = (propertyId: string, dataUrl: string) => {
    const a = document.createElement('a')
    a.href = dataUrl
    a.download = `${propertyId}.png`
    a.click()
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-semibold">{t.qr.title}</h1>
        <p className="text-sm text-[#5F5E5A]">{t.qr.subtitle}</p>
      </div>
      <section className="rounded-2xl border border-[#D3D1C7] bg-white p-4">
        <h2 className="font-semibold">{t.qr.title}</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {mockProperties.map((p) => {
            const dataUrl = generatePropertyQrDataUrl(p.propertyId)
            return (
              <div
                key={p.propertyId}
                className="rounded-xl border border-[#D3D1C7] p-3"
              >
                <p className="text-sm font-medium">{p.propertyId}</p>
                <img
                  src={dataUrl}
                  alt={p.propertyId}
                  className="mx-auto w-24"
                />
                <div className="mt-2 flex gap-2">
                  <button
                    type="button"
                    onClick={() => downloadQr(p.propertyId, dataUrl)}
                    className="min-h-10 flex-1 rounded-xl bg-[#0F6E56] px-3 text-sm font-medium text-white hover:bg-[#085041]"
                  >
                    <Download size={16} aria-hidden="true" />
                    {t.qr.download}
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="min-h-10 flex-1 rounded-xl border border-[#D3D1C7] px-3 text-sm font-medium hover:border-[#0F6E56]"
                  >
                    <Printer size={16} aria-hidden="true" />
                    {t.qr.print}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
