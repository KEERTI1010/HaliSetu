import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Home,
  Menu,
  X,
  Search,
  History,
  Receipt,
  Pencil,
  ArrowRight,
} from 'lucide-react'
import heroImage from '../../assets/hero-hallisetu.webp'
import { translations, langLabels, type Lang } from '../../locales/translations'
import { useLanguage } from '../../context/LanguageContext.tsx'

export function LandingPage() {
  const { lang, setLang } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const t = translations[lang]
  const navigate = useNavigate()

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#2C2C2A]">
      <header className="sticky top-0 z-20 border-b border-[#D3D1C7] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2 font-semibold text-[#0F6E56]">
            <Home size={22} aria-hidden="true" />
            <span>HalliSetu</span>
          </div>
          <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
            <button onClick={() => scrollTo('hero')} className="hover:text-[#0F6E56]">
              {t.nav.home}
            </button>
            <button onClick={() => scrollTo('services')} className="hover:text-[#0F6E56]">
              {t.nav.services}
            </button>
            <button onClick={() => scrollTo('how')} className="hover:text-[#0F6E56]">
              {t.nav.howItWorks}
            </button>
            <button onClick={() => scrollTo('about')} className="hover:text-[#0F6E56]">
              {t.nav.about}
            </button>
          </nav>
          <div className="flex items-center gap-3">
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
            <button
              onClick={() => navigate('/citizen/lookup')}
              className="hidden rounded-full bg-[#0F6E56] px-4 py-2 text-sm font-medium text-white hover:bg-[#085041] md:inline-flex min-h-12"
            >
              {t.findProperty}
            </button>
            <button
              className="md:hidden"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="border-t border-[#D3D1C7] bg-white md:hidden">
            <nav className="flex flex-col gap-2 px-4 py-3" aria-label="Mobile">
              <button onClick={() => scrollTo('hero')} className="text-left">
                {t.nav.home}
              </button>
              <button onClick={() => scrollTo('services')} className="text-left">
                {t.nav.services}
              </button>
              <button onClick={() => scrollTo('how')} className="text-left">
                {t.nav.howItWorks}
              </button>
              <button onClick={() => scrollTo('about')} className="text-left">
                {t.nav.about}
              </button>
              <button
                onClick={() => navigate('/citizen/lookup')}
                className="rounded-full bg-[#0F6E56] px-4 py-2 text-sm font-medium text-white"
              >
                {t.findProperty}
              </button>
            </nav>
          </div>
        )}
      </header>

      <main>
        <section id="hero" className="mx-auto max-w-6xl px-4 py-16 md:py-24">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <h1 className="text-4xl font-bold leading-tight md:text-5xl">{t.heroTitle}</h1>
              <p className="mt-4 text-lg text-[#5F5E5A]">{t.heroDesc}</p>
              <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => navigate('/citizen/lookup')}
                className="inline-flex items-center gap-2 rounded-full border border-[#0F6E56] bg-white px-5 py-3 font-medium text-[#0F6E56] hover:border-[#085041]"
              >
                {t.findProperty} <ArrowRight size={18} aria-hidden="true" />
              </button>
              <button
                onClick={() => navigate('/auth')}
                className="inline-flex items-center gap-2 rounded-full bg-[#0F6E56] px-5 py-3 font-medium text-white hover:bg-[#085041]"
              >
                {t.getStarted}
              </button>
                <button
                  onClick={() => scrollTo('services')}
                  className="inline-flex items-center gap-2 rounded-full border border-[#D3D1C7] bg-white px-5 py-3 font-medium hover:border-[#0F6E56]"
                >
                  {t.exploreServices}
                </button>
              </div>
            </div>
            <div className="flex justify-center">
              <img
                src={heroImage}
                alt=""
                className="h-auto w-full max-w-md rounded-3xl object-contain md:max-w-lg"
              />
            </div>
          </div>
        </section>

        <section id="services" className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="text-2xl font-semibold">{t.quickServices}</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Search, label: t.qs1 },
              { icon: History, label: t.qs2 },
              { icon: Receipt, label: t.qs3 },
              { icon: Pencil, label: t.qs4 },
            ].map(({ icon: Icon, label }, i) => (
              <div
                key={i}
                className="rounded-2xl border border-[#D3D1C7] bg-white p-5 shadow-sm"
              >
                <Icon size={24} className="text-[#0F6E56]" aria-hidden="true" />
                <p className="mt-3 font-medium">{label}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="how" className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="text-2xl font-semibold">{t.howItWorks}</h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-4">
            {[t.step1, t.step2, t.step3, t.step4].map((s, i) => (
              <li
                key={i}
                className="rounded-2xl border border-[#D3D1C7] bg-white p-5"
              >
                <span className="text-sm font-semibold text-[#0F6E56]">{i + 1}</span>
                <p className="mt-2">{s}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="about" className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="text-2xl font-semibold">{t.about}</h2>
          <p className="mt-4 max-w-3xl text-[#5F5E5A]">{t.aboutText}</p>
        </section>
      </main>

      <footer className="border-t border-[#D3D1C7] bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-[#5F5E5A] md:flex-row md:justify-between">
          <span>{t.footerLinks}: Home, Services, How it works, About</span>
          <span className="font-medium text-[#A65E00]">{t.demoNotice}</span>
        </div>
      </footer>
    </div>
  )
}
