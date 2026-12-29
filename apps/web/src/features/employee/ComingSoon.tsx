import type { ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext.tsx'
import { employeeTranslations } from '../../locales/employeeTranslations'

interface ComingSoonProps {
  title: string
  description: string
  icon: ReactNode
}

export function ComingSoon({ title, description, icon }: ComingSoonProps) {
  const { lang } = useLanguage()
  const t = employeeTranslations[lang]
  const [searchParams] = useSearchParams()
  const employeeId = searchParams.get('employeeId')
  const to = employeeId ? `/employee?employeeId=${encodeURIComponent(employeeId)}` : '/employee'

  return (
    <section className="rounded-2xl border border-[#D3D1C7] bg-white p-6 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E1F5EE] text-[#0F6E56]">
        {icon}
      </div>
      <h2 className="mt-4 text-lg font-semibold">{title}</h2>
      <p className="mt-1 text-sm text-[#5F5E5A]">{description}</p>
      <span className="mt-3 inline-block rounded-full bg-[#FDF6E9] px-3 py-1 text-xs font-semibold text-[#A65E00]">
        {t.comingSoon.badge}
      </span>
      <div className="mt-5">
      <Link
        to={to}
        className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#0F6E56] px-4 font-medium text-white hover:bg-[#085041]"
      >
          {t.comingSoon.backToToday}
        </Link>
      </div>
    </section>
  )
}
