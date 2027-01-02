import { useState, useEffect, useMemo, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { getPayments, totalPaidAmount } from '../../lib/payments'
import { findReceiptData, downloadReceiptFile } from '../../lib/receipt'
import { mockProperties, type Transaction } from '../../features/citizen/mockProperties'
import { generatePropertyQrDataUrl } from '../../features/employee/propertyQr'
import { dashboardTranslations } from '../../locales/dashboardTranslations'
import type { Lang } from '../../locales/translations'
import { langLabels, formatDateForLang } from '../../locales/translations'
import type { PaymentRecord } from '../../lib/payments'
import { useLanguage } from '../../context/LanguageContext.tsx'

type TxItem = Transaction | PaymentRecord

export function CitizenDashboard() {
  const navigate = useNavigate()
  const { lang, setLang } = useLanguage()
  const t = dashboardTranslations[lang]

  const verifiedId = sessionStorage.getItem('verifiedPropertyId')

  const verifiedProperty = useMemo(() => {
    if (!verifiedId) return null
    return mockProperties.find((p) => p.propertyId === verifiedId) || null
  }, [verifiedId])

  const [selectedId, setSelectedId] = useState<string>(verifiedProperty?.propertyId || '')

  const property = useMemo(() => {
    return mockProperties.find((p) => p.propertyId === selectedId) || null
  }, [selectedId])

  const qrDataUrl = useMemo(() => {
    if (!property) return ''
    return generatePropertyQrDataUrl(property.propertyId)
  }, [property])

  const handleDownloadQr = () => {
    if (!property || !qrDataUrl) return
    const a = document.createElement('a')
    a.href = qrDataUrl
    a.download = `${property.propertyId}.png`
    a.click()
  }

  const paid = property ? totalPaidAmount(property.propertyId, property.paidAmount) : 0
  const outstanding = Math.max(0, (property?.assessedTax ?? 0) - paid)
  const status =
    !property || paid >= (property?.assessedTax ?? 0)
      ? 'paid'
      : paid > 0
        ? 'due'
        : 'overdue'

  const txList = useMemo<TxItem[]>(() => {
    if (!property) return []
    return [...property.transactions, ...getPayments(property.propertyId)]
  }, [property])

  const statusLabel =
    status === 'paid' ? t.statusPaid : status === 'due' ? t.statusDue : t.statusOverdue
  const statusColor =
    status === 'paid' ? 'text-[#0F6E56]' : status === 'due' ? 'text-[#A65E00]' : 'text-red-600'

  const latestTransactionId = useMemo(() => {
    if (txList.length === 0) return null
    const latest = txList[txList.length - 1]
    return 'id' in latest ? latest.id : 'transactionId' in latest ? latest.transactionId : null
  }, [txList])

  const historyRef = useRef<HTMLElement | null>(null)
  const [historyHighlighted, setHistoryHighlighted] = useState(false)
  const historyHighlightTimer = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (historyHighlightTimer.current) window.clearTimeout(historyHighlightTimer.current)
    }
  }, [])

  const handleViewHistory = () => {
    historyRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setHistoryHighlighted(true)
    if (historyHighlightTimer.current) window.clearTimeout(historyHighlightTimer.current)
    historyHighlightTimer.current = window.setTimeout(() => setHistoryHighlighted(false), 1600)
  }

  useEffect(() => {
    if (!verifiedId) {
      navigate('/citizen/lookup')
    } else if (!verifiedProperty) {
      sessionStorage.removeItem('verifiedPropertyId')
      navigate('/citizen/lookup')
    }
  }, [verifiedId, verifiedProperty, navigate])

  if (!verifiedId || !verifiedProperty || !property) return null

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#2C2C2A]">
      <header className="border-b border-[#D3D1C7] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <h1 className="text-lg font-semibold text-[#0F6E56]">{t.welcome}</h1>
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value as Lang)}
            aria-label="Language"
            className="min-h-12 rounded-full border border-[#D3D1C7] bg-white px-3 py-2 text-sm"
          >
            {(Object.keys(langLabels) as Lang[]).map((l) => (
              <option key={l} value={l}>
                {langLabels[l]}
              </option>
            ))}
          </select>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 space-y-6">
        <section className="rounded-2xl border border-[#D3D1C7] bg-white p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-[#5F5E5A]">{t.propertyId}</p>
              <p className="font-semibold">{property.propertyId}</p>
            </div>
            <div>
              <p className="text-sm text-[#5F5E5A]">{t.village}</p>
              <p className="font-semibold">{property.village}</p>
            </div>
            <select
              value={selectedId}
              onChange={(e) => {
                setSelectedId(e.target.value)
                sessionStorage.setItem('verifiedPropertyId', e.target.value)
              }}
              className="min-h-12 rounded-xl border border-[#D3D1C7] bg-white px-3"
              aria-label="Select property"
            >
              {mockProperties.map((p) => (
                <option key={p.propertyId} value={p.propertyId}>
                  {p.propertyId}
                </option>
              ))}
            </select>
          </div>
        </section>

        <section className="rounded-2xl border border-[#D3D1C7] bg-white p-5">
          <h2 className="text-lg font-semibold">{t.qrTitle}</h2>
          <div className="mt-4 flex flex-col items-center gap-3">
            <img
              src={qrDataUrl}
              alt={property.propertyId}
              className="mx-auto w-24"
            />
            <p className="text-sm font-medium">{property.propertyId}</p>
            <button
              onClick={handleDownloadQr}
              className="min-h-12 rounded-xl border border-[#D3D1C7] px-4 text-sm font-medium hover:border-[#0F6E56]"
            >
              {t.qrDownload}
            </button>
          </div>
        </section>

        <section className="rounded-2xl border border-[#D3D1C7] bg-white p-5">
          <h2 className="text-lg font-semibold">{t.financialYear}</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div>
              <p className="text-sm text-[#5F5E5A]">{t.assessed}</p>
              <p className="text-xl font-bold">₹{property.assessedTax}</p>
            </div>
            <div>
              <p className="text-sm text-[#5F5E5A]">{t.paid}</p>
              <p className="text-xl font-bold">₹{paid}</p>
            </div>
            <div>
              <p className="text-sm text-[#5F5E5A]">{t.outstanding}</p>
              <p className="text-xl font-bold">₹{outstanding}</p>
            </div>
          </div>
          <p className={`mt-3 font-medium ${statusColor}`}>
            {statusLabel}
          </p>
          <p className="mt-1 text-xs text-[#5F5E5A]">{t.demoLabel}</p>
        </section>

        <section className="rounded-2xl border border-[#D3D1C7] bg-white p-5">
          <h2 className="text-lg font-semibold">{t.propertyDetails}</h2>
          <dl className="mt-3 grid gap-2 sm:grid-cols-2 text-sm">
            <div><dt className="text-[#5F5E5A]">{t.owner}</dt><dd>{property.ownerName}</dd></div>
            <div><dt className="text-[#5F5E5A]">{t.propertyType}</dt><dd>{property.propertyType === 'Commercial' ? t.propertyTypes.commercial : property.propertyType === 'Residential' ? t.propertyTypes.residential : property.propertyType}</dd></div>
            <div><dt className="text-[#5F5E5A]">{t.ward}</dt><dd>{t.ward} {property.ward.match(/\d+/)?.[0] ?? property.ward}</dd></div>
            <div><dt className="text-[#5F5E5A]">{t.taluk}</dt><dd>{property.taluk}</dd></div>
            <div><dt className="text-[#5F5E5A]">{t.district}</dt><dd>{property.district}</dd></div>
            <div><dt className="text-[#5F5E5A]">{t.area}</dt><dd>{property.areaSqFt}</dd></div>
          </dl>
        </section>

        <section className="rounded-2xl border border-[#D3D1C7] bg-white p-5">
          <h2 className="text-lg font-semibold">{t.quickActions}</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <button onClick={() => navigate('/citizen/payment')} className="min-h-12 rounded-xl bg-[#0F6E56] text-white hover:bg-[#085041]">
              {t.payTax}
            </button>
            <button onClick={handleViewHistory} className="min-h-12 rounded-xl border border-[#D3D1C7] hover:border-[#0F6E56]">
              {t.history}
            </button>
            <button
              onClick={() => {
                if (!latestTransactionId) {
                  alert(`${t.receipt} — ${t.comingSoon}`)
                  return
                }
                const data = findReceiptData(latestTransactionId)
                if (data) {
                  downloadReceiptFile(data)
                } else {
                  navigate(`/citizen/receipt/${latestTransactionId}`)
                }
              }}
              disabled={!latestTransactionId}
              className="min-h-12 rounded-xl border border-[#D3D1C7] hover:border-[#0F6E56] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {t.receipt}
            </button>
            <button onClick={() => navigate('/citizen/correction')} className="min-h-12 rounded-xl border border-[#D3D1C7] hover:border-[#0F6E56]">
              {t.correction}
            </button>
            <button onClick={() => navigate('/citizen/help')} className="min-h-12 rounded-xl border border-[#D3D1C7] hover:border-[#0F6E56]">
              {t.help}
            </button>
            <button onClick={() => navigate('/citizen/properties')} className="min-h-12 rounded-xl border border-[#D3D1C7] hover:border-[#0F6E56]">
              {t.myProperties}
            </button>
            <button onClick={() => navigate('/citizen/notifications')} className="min-h-12 rounded-xl border border-[#D3D1C7] hover:border-[#0F6E56]">
              {t.notifications}
            </button>
            <button onClick={() => navigate('/citizen/complaints')} className="min-h-12 rounded-xl border border-[#D3D1C7] hover:border-[#0F6E56]">
              {t.complaints}
            </button>
            <button onClick={() => navigate('/citizen/assisted-payment')} className="min-h-12 rounded-xl border border-[#D3D1C7] hover:border-[#0F6E56]">
              {t.assistedPayment}
            </button>
          </div>
        </section>

        <section ref={historyRef} id="history" className={`rounded-2xl border border-[#D3D1C7] bg-white p-5 transition-shadow duration-300 ${historyHighlighted ? 'ring-2 ring-[#0F6E56]' : ''}`}>
          <h2 className="text-lg font-semibold">{t.paymentHistory}</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {txList.length === 0 && <li>{t.noTransactions || 'No transactions'}</li>}
            {txList.map((tx: TxItem, index: number) => {
              const txKey = 'id' in tx ? tx.id : 'transactionId' in tx ? tx.transactionId : `tx-${index}`
              const txId = 'id' in tx ? tx.id : 'transactionId' in tx ? tx.transactionId : null
              const txDate = tx.date
              const txAmount = tx.amount
              const txStatus = 'status' in tx ? tx.status : 'Paid'
              const txStatusLabel = txStatus === 'Paid' ? t.statusPaid : txStatus
              return (
                <li key={txKey} className="flex justify-between border-b border-[#D3D1C7] pb-2">
                  <span>{formatDateForLang(txDate, lang)} · {txId}</span>
                  <span>
                    ₹{txAmount} · {txStatusLabel}{' '}
                    <button
                      className="text-[#0F6E56] underline"
                      onClick={() => {
                        if (txId) navigate(`/citizen/receipt/${txId}`)
                      }}
                    >
                      {t.receiptLink}
                    </button>
                  </span>
                </li>
              )
            })}
          </ul>
          <p className="mt-2 text-xs text-[#5F5E5A]">{t.demoLabel}</p>
        </section>

        {property.dueDate && (
          <section className="rounded-2xl border border-[#D3D1C7] bg-white p-5">
            <p className="text-sm text-[#5F5E5A]">{t.dueDate}: {formatDateForLang(property.dueDate, lang)}</p>
          </section>
        )}
      </main>
    </div>
  )
}
