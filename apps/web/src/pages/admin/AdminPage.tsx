import { Fragment, useCallback, useEffect, useState } from 'react'
import { adminTranslations } from '../../locales/adminTranslations'
import { useLanguage } from '../../context/LanguageContext.tsx'
import { langLabels, formatDateForLang } from '../../locales/translations'
import { employees } from '../../features/employee/mockEmployeeData'
import { mockProperties } from '../../features/citizen/mockProperties'
import {
  deleteAssisted,
  deleteComplaint,
  deleteCorrection,
  getComplaints,
  getCorrections,
  getAssisted,
} from '../../lib/servicesStorage'
import { getPayments, totalPaidAmount } from '../../lib/payments'

interface AdminProperty {
  propertyId: string
  ownerName: string
  address: string
  ward: string
  propertyType: string
  areaSqFt: number
  village: string
  taluk: string
  district: string
  assessedTax: number
  paidAmount: number
  dueDate: string | null
  transactions: { id: string; date: string; amount: number; status: string }[]
}

export function AdminPage() {
  const { lang, setLang } = useLanguage()
  const t = adminTranslations[lang]
  const [search, setSearch] = useState('')
  const [wardFilter, setWardFilter] = useState('')
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const properties: AdminProperty[] = mockProperties
  const wards = Array.from(new Set(properties.map((p) => p.ward)))
  const totalTaxCollected = properties.reduce(
    (sum, p) => sum + totalPaidAmount(p.propertyId, p.paidAmount),
    0,
  )
  const totalOutstanding = properties.reduce((sum, p) => {
    const paid = totalPaidAmount(p.propertyId, p.paidAmount)
    return sum + Math.max(0, p.assessedTax - paid)
  }, 0)

  const filteredProperties = properties.filter((p) => {
    const matchesSearch =
      search.trim() === '' ||
      [p.propertyId, p.ownerName, p.address].some((s) =>
        s.toLowerCase().includes(search.trim().toLowerCase()),
      )
    const matchesWard = wardFilter === '' || p.ward === wardFilter
    return matchesSearch && matchesWard
  })

  const storedPayments = mockProperties.flatMap((p) => getPayments(p.propertyId))
  const recentActivity = [
    ...storedPayments.map((p) => ({
      id: p.transactionId,
      date: p.date,
      amount: p.amount,
      propertyId: p.propertyId,
      ownerName: mockProperties.find((x) => x.propertyId === p.propertyId)?.ownerName ?? '',
    })),
    ...mockProperties.flatMap((p) =>
      p.transactions.map((tx) => ({
        id: tx.id,
        date: tx.date,
        amount: tx.amount,
        propertyId: p.propertyId,
        ownerName: p.ownerName,
      })),
    ),
  ]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5)

  const [requests, setRequests] = useState(() => ({
    corrections: getCorrections(),
    complaints: getComplaints(),
    assisted: getAssisted(),
  }))

  const refreshRequests = useCallback(() => {
    setRequests({
      corrections: getCorrections(),
      complaints: getComplaints(),
      assisted: getAssisted(),
    })
  }, [])

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key && (e.key === 'hs_corrections' || e.key === 'hs_complaints' || e.key === 'hs_assisted' || e.key === 'hallisetu_payments')) {
        refreshRequests()
      }
    }
    const onVisibility = () => {
      if (document.visibilityState === 'visible') refreshRequests()
    }
    window.addEventListener('storage', onStorage)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      window.removeEventListener('storage', onStorage)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [refreshRequests])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const paymentStatusOf = (p: AdminProperty) => {
    const paid = totalPaidAmount(p.propertyId, p.paidAmount)
    if (paid >= p.assessedTax) return t.statusPaid
    if (paid > 0) return t.statusOutstanding
    return t.statusUnpaid
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#2C2C2A]">
      <header className="sticky top-0 z-30 border-b border-[#D3D1C7] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="font-semibold text-[#0F6E56]">HalliSetu</div>
          <div className="flex items-center gap-3">
            <span className="hidden text-xs text-[#5F5E5A] sm:inline">{t.demoNotice}</span>
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value as typeof lang)}
              aria-label="Language"
              className="min-h-12 rounded-full border border-[#D3D1C7] bg-white px-3 py-2 text-sm"
            >
              {(Object.keys(langLabels) as typeof lang[]).map((l) => (
                <option key={l} value={l}>
                  {langLabels[l]}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-6xl gap-6 px-4 py-6">
        <nav className="hidden w-56 shrink-0 md:block">
          <div className="flex flex-col gap-1 rounded-2xl border border-[#D3D1C7] bg-white p-3">
            {[
              { id: 'overview', label: t.navOverview },
              { id: 'properties', label: t.navPropertyManagement },
              { id: 'employees', label: t.navEmployeeManagement },
              { id: 'requests', label: t.navServiceRequests },
            ].map(({ id, label }) => (
              <button
                key={id}
                type="button"
                onClick={() => scrollTo(id)}
                className="rounded-xl px-3 py-2 text-left text-sm hover:bg-[#F1F0EA]"
              >
                {label}
              </button>
            ))}
          </div>
        </nav>

        <main className="min-w-0 flex-1">
          <section id="overview">
            <h1 className="text-2xl font-semibold">{t.welcome}</h1>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: t.totalProperties, value: String(properties.length) },
                { label: t.totalTaxCollected, value: totalTaxCollected.toLocaleString('en-IN') },
                { label: t.pendingTax, value: totalOutstanding.toLocaleString('en-IN') },
                { label: t.registeredEmployees, value: String(employees.length) },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className="rounded-2xl border border-[#D3D1C7] bg-white p-5 shadow-sm"
                >
                  <p className="text-sm text-[#5F5E5A]">{label}</p>
                  <p className="mt-2 text-2xl font-semibold">{value}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-[#D3D1C7] bg-white p-5 shadow-sm">
              <h2 className="font-semibold">{t.recentActivity}</h2>
              <ul className="mt-4 divide-y divide-[#D3D1C7]">
                {recentActivity.map((txn) => (
                  <li key={txn.id} className="flex items-center justify-between py-2 text-sm">
                    <span>{txn.id}</span>
                    <span className="text-[#5F5E5A]">
                      {txn.propertyId} · {txn.ownerName} · {txn.date} · ₹{txn.amount.toLocaleString('en-IN')}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section id="properties" className="mt-12">
            <h2 className="text-xl font-semibold">{t.propertyManagement}</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t.searchPlaceholder}
                aria-label={t.searchPlaceholder}
                className="min-h-12 flex-1 rounded-xl border border-[#D3D1C7] bg-white px-3 py-2 text-sm"
              />
              <select
                value={wardFilter}
                onChange={(e) => setWardFilter(e.target.value)}
                aria-label={t.allWards}
                className="min-h-12 rounded-xl border border-[#D3D1C7] bg-white px-3 py-2 text-sm"
              >
                <option value="">{t.allWards}</option>
                {wards.map((w) => (
                  <option key={w} value={w}>
                    {w}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-4 overflow-x-auto rounded-2xl border border-[#D3D1C7] bg-white shadow-sm">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F1F0EA] text-xs uppercase text-[#5F5E5A]">
                  <tr>
                    <th className="px-4 py-3">{t.propertyId}</th>
                    <th className="px-4 py-3">{t.owner}</th>
                    <th className="px-4 py-3">{t.ward}</th>
                    <th className="px-4 py-3">{t.taxAmount}</th>
                    <th className="px-4 py-3">{t.paymentStatus}</th>
                    <th className="px-4 py-3">{t.viewDetails}</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProperties.map((p) => (
                    <Fragment key={p.propertyId}>
                      <tr className="border-t border-[#D3D1C7]">
                        <td className="px-4 py-3">{p.propertyId}</td>
                        <td className="px-4 py-3">{p.ownerName}</td>
                        <td className="px-4 py-3">{p.ward}</td>
                        <td className="px-4 py-3">₹{p.assessedTax.toLocaleString('en-IN')}</td>
                        <td className="px-4 py-3">{paymentStatusOf(p)}</td>
                        <td className="px-4 py-3">
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedId(expandedId === p.propertyId ? null : p.propertyId)
                            }
                            className="min-h-10 rounded-full border border-[#D3D1C7] px-3 py-1 text-sm hover:border-[#0F6E56]"
                          >
                            {t.viewDetails}
                          </button>
                        </td>
                      </tr>
                      {expandedId === p.propertyId && (
                        <tr key={`${p.propertyId}-details`} className="border-t border-[#D3D1C7] bg-[#FAF9F5]">
                          <td colSpan={6} className="px-4 py-4 text-sm">
                            <p>
                              {t.address}: {p.address}
                            </p>
                            <p>
                              {t.propertyType}: {p.propertyType}
                            </p>
                            <p>
                              {t.outstanding}: ₹
                              {Math.max(0, p.assessedTax - totalPaidAmount(p.propertyId, p.paidAmount)).toLocaleString('en-IN')}
                            </p>
                            <p>
                              {t.assessed}: ₹{p.assessedTax.toLocaleString('en-IN')}
                            </p>
                            <p>
                              {t.paid}: ₹{totalPaidAmount(p.propertyId, p.paidAmount).toLocaleString('en-IN')}
                            </p>
                            {p.dueDate && <p>{t.dueDate}: {p.dueDate}</p>}
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  ))}
                  {filteredProperties.length === 0 && (
                    <tr>
                      <td colSpan={6} className="px-4 py-4 text-[#5F5E5A]">
                        {t.noProperties}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <section id="employees" className="mt-12">
            <h2 className="text-xl font-semibold">{t.employeeManagement}</h2>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-[#D3D1C7] bg-white shadow-sm">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F1F0EA] text-xs uppercase text-[#5F5E5A]">
                  <tr>
                    <th className="px-4 py-3">{t.name}</th>
                    <th className="px-4 py-3">{t.role}</th>
                    <th className="px-4 py-3">{t.assignedWard}</th>
                    <th className="px-4 py-3">{t.status}</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.map((e) => (
                    <tr key={e.id} className="border-t border-[#D3D1C7]">
                      <td className="px-4 py-3">{e.name}</td>
                      <td className="px-4 py-3">{e.role}</td>
                      <td className="px-4 py-3">{e.assignedWard}</td>
                      <td className="px-4 py-3">{t.statusActive}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="requests" className="mt-12">
            <h2 className="text-xl font-semibold">{t.serviceRequests}</h2>
            {requests.corrections.length === 0 && requests.complaints.length === 0 && requests.assisted.length === 0 ? (
              <p className="mt-4 text-sm text-[#5F5E5A]">{t.noRequests}</p>
            ) : (
              <div className="mt-4 grid gap-6 lg:grid-cols-3">
                <div className="rounded-2xl border border-[#D3D1C7] bg-white p-5 shadow-sm">
                  <h3 className="font-semibold">{t.corrections}</h3>
                  {requests.corrections.length === 0 ? (
                    <p className="mt-2 text-sm text-[#5F5E5A]">{t.noRequests}</p>
                  ) : (
                    <ul className="mt-2 divide-y divide-[#D3D1C7]">
                      {requests.corrections.map((c) => (
                        <li key={c.id} className="py-2 text-sm">
                          <span className="font-medium">{c.id}</span>
                          <span className="block text-[#5F5E5A]">
                            {c.propertyId} · {c.category}
                          </span>
                          <span className="block text-[#5F5E5A]">
                            {t.status}: {c.status} · {t.reqDate}: {formatDateForLang(c.date, lang)}
                          </span>
                          <span className="block text-[#5F5E5A]">
                            {t.reqRequestedChange}: {c.requestedChange}
                          </span>
                          <span className="block text-[#5F5E5A]">
                            {t.reqReason}: {c.reason}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              if (window.confirm(t.deleteConfirm)) {
                                deleteCorrection(c.id)
                                refreshRequests()
                              }
                            }}
                            className="mt-1 text-sm text-red-600 underline"
                          >
                            {t.delete}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="rounded-2xl border border-[#D3D1C7] bg-white p-5 shadow-sm">
                  <h3 className="font-semibold">{t.complaints}</h3>
                  {requests.complaints.length === 0 ? (
                    <p className="mt-2 text-sm text-[#5F5E5A]">{t.noRequests}</p>
                  ) : (
                    <ul className="mt-2 divide-y divide-[#D3D1C7]">
                      {requests.complaints.map((c) => (
                        <li key={c.id} className="py-2 text-sm">
                          <span className="font-medium">{c.id}</span>
                          <span className="block text-[#5F5E5A]">
                            {c.propertyId ? `${c.propertyId} · ` : ''}{c.subject}
                          </span>
                          <span className="block text-[#5F5E5A]">
                            {t.reqCategory}: {c.category}
                          </span>
                          <span className="block text-[#5F5E5A]">
                            {t.status}: {c.status} · {t.reqDate}: {formatDateForLang(c.date, lang)}
                          </span>
                          <span className="block text-[#5F5E5A]">
                            {t.reqDescription}: {c.description}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              if (window.confirm(t.deleteConfirm)) {
                                deleteComplaint(c.id)
                                refreshRequests()
                              }
                            }}
                            className="mt-1 text-sm text-red-600 underline"
                          >
                            {t.delete}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="rounded-2xl border border-[#D3D1C7] bg-white p-5 shadow-sm">
                  <h3 className="font-semibold">{t.assisted}</h3>
                  {requests.assisted.length === 0 ? (
                    <p className="mt-2 text-sm text-[#5F5E5A]">{t.noRequests}</p>
                  ) : (
                    <ul className="mt-2 divide-y divide-[#D3D1C7]">
                      {requests.assisted.map((a) => (
                        <li key={a.id} className="py-2 text-sm">
                          <span className="font-medium">{a.id}</span>
                          <span className="block text-[#5F5E5A]">
                            {a.propertyId} · ₹{a.outstanding}
                          </span>
                          <span className="block text-[#5F5E5A]">
                            {t.status}: {a.status} · {t.reqDate}: {formatDateForLang(a.date, lang)}
                          </span>
                          <span className="block text-[#5F5E5A]">
                            {t.reqReason}: {a.reason}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              if (window.confirm(t.deleteConfirm)) {
                                deleteAssisted(a.id)
                                refreshRequests()
                              }
                            }}
                            className="mt-1 text-sm text-red-600 underline"
                          >
                            {t.delete}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  )
}
