import { useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { mockProperties } from '../../features/citizen/mockProperties'
import { useLanguage } from '../../context/LanguageContext.tsx'
import { formatDateForLang } from '../../locales/translations'
import { receiptTranslations } from '../../locales/citizenPageTranslations'

interface PaymentRecord {
  transactionId: string
  propertyId: string
  amount: number
  method: string
  date: string
  financialYear: string
}

function findMockTransaction(transactionId: string): { record: PaymentRecord; property: typeof mockProperties[0] } | null {
  for (const prop of mockProperties) {
    const tx = prop.transactions.find((t) => t.id === transactionId)
    if (tx) {
      return {
        record: {
          transactionId: tx.id,
          propertyId: prop.propertyId,
          amount: tx.amount,
          method: 'Demo Payment',
          date: tx.date,
          financialYear: '2026-27',
        },
        property: prop,
      }
    }
  }
  return null
}

type ReceiptText = (typeof receiptTranslations)['en']

function localizeMethod(method: string, t: ReceiptText): string {
  if (method === 'Demo Payment') return t.demoPayment
  if (method.includes('UPI')) return t.methods.upi
  if (method.includes('Card')) return t.methods.card
  if (method.includes('Net Banking')) return t.methods.netBanking
  if (method.includes('Wallet')) return t.methods.wallet
  return method
}

export function Receipt() {
  const { transactionId } = useParams()
  const navigate = useNavigate()
  const { lang } = useLanguage()
  const t = receiptTranslations[lang]
  const { record, property } = useMemo(() => {
    if (!transactionId) return { record: null, property: null }

    // First check localStorage for dynamic payments
    const all: PaymentRecord[] = JSON.parse(localStorage.getItem('hallisetu_payments') || '[]')
    const localRecord = all.find((p) => p.transactionId === transactionId)
    if (localRecord) {
      const prop = mockProperties.find((p) => p.propertyId === localRecord.propertyId) || null
      return { record: localRecord, property: prop }
    }

    // Then check mock transactions
    const mockResult = findMockTransaction(transactionId)
    if (mockResult) {
      return { record: mockResult.record, property: mockResult.property }
    }

    return { record: null, property: null }
  }, [transactionId])

  if (!record) return <div className="p-6">{t.notFound}</div>

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#2C2C2A] p-4 flex items-center justify-center">
      <div id="receipt" className="w-full max-w-md rounded-2xl border border-[#D3D1C7] bg-white p-6 space-y-2">
        <h1 className="text-xl font-bold text-[#0F6E56]">HalliSetu</h1>
        <p className="text-sm text-[#5F5E5A]">{t.subtitle}</p>
        <hr className="my-2" />
        <p className="text-sm">{t.receiptNo}: {record.transactionId}</p>
        <p className="text-sm">{t.transactionId}: {record.transactionId}</p>
        <p className="text-sm">{t.propertyId}: {record.propertyId}</p>
        {property && <p className="text-sm">{t.owner}: {property.ownerName}</p>}
        <p className="text-sm">{t.amount}: ₹{record.amount}</p>
        <p className="text-sm">{t.method}: {localizeMethod(record.method, t)}</p>
        <p className="text-sm">{t.date}: {formatDateForLang(record.date, lang)}</p>
        <p className="text-sm">{t.financialYear}: {record.financialYear}</p>
        <p className="text-sm">{t.status}: {t.statusPaid}</p>
        <p className="text-xs text-[#A65E00] mt-2">{t.disclaimer}</p>
        <div className="flex gap-3 mt-4">
          <button onClick={() => window.print()} className="flex-1 min-h-12 rounded-xl bg-[#0F6E56] text-white hover:bg-[#085041]">
            {t.downloadPdf}
          </button>
          <button onClick={() => navigate('/citizen/dashboard')} className="flex-1 min-h-12 rounded-xl border border-[#D3D1C7] hover:border-[#0F6E56]">
            {t.back}
          </button>
        </div>
      </div>
    </div>
  )
}
