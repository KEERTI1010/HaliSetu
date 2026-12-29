import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { mockProperties, type Property } from '../../features/citizen/mockProperties'
import { useLanguage } from '../../context/LanguageContext.tsx'
import { lookupTranslations } from '../../locales/citizenPagesTranslations'

const DEMO_OTP = '123456'
const OTP_EXPIRY_MS = 5 * 60 * 1000
const LOCKOUT_MS = 15 * 60 * 1000
const MAX_ATTEMPTS = 3

export function PropertyLookup() {
  const navigate = useNavigate()
  const { lang } = useLanguage()
  const t = lookupTranslations[lang]
  const [propertyId, setPropertyId] = useState('')
  const [property, setProperty] = useState<Property | null>(null)
  const [lookupError, setLookupError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const [otpSent, setOtpSent] = useState(false)
  const [otp, setOtp] = useState('')
  const [otpError, setOtpError] = useState<string | null>(null)
  const [attempts, setAttempts] = useState(0)
  const [lockedUntil, setLockedUntil] = useState<number | null>(null)
  const [otpExpiry, setOtpExpiry] = useState<number | null>(null)

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault()
    setLookupError(null)
    setProperty(null)
    setLoading(true)
    setTimeout(() => {
      const found = mockProperties.find((p) => p.propertyId === propertyId.trim())
      if (!found) {
        setLookupError(t.propertyNotFound)
      } else {
        setProperty(found)
      }
      setLoading(false)
    }, 400)
  }

  const sendOtp = () => {
    setOtpSent(true)
    setOtp('')
    setOtpError(null)
    setAttempts(0)
    setOtpExpiry(Date.now() + OTP_EXPIRY_MS)
  }

  const verifyOtp = (e: React.FormEvent) => {
    e.preventDefault()
    if (lockedUntil && Date.now() < lockedUntil) {
      setOtpError(t.otpLocked)
      return
    }
    if (otpExpiry && Date.now() > otpExpiry) {
      setOtpError(t.otpExpired)
      return
    }
    if (otp === DEMO_OTP) {
      sessionStorage.setItem('verifiedPropertyId', property!.propertyId)
      navigate('/citizen/dashboard')
    } else {
      const next = attempts + 1
      setAttempts(next)
      if (next >= MAX_ATTEMPTS) {
        setLockedUntil(Date.now() + LOCKOUT_MS)
        setOtpError(t.tooManyAttempts)
      } else {
        setOtpError(t.incorrectOtp(MAX_ATTEMPTS - next))
      }
    }
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#2C2C2A] flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl border border-[#D3D1C7] bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold">{t.title}</h1>
        <p className="mt-2 text-sm text-[#5F5E5A]">{t.description}</p>

        <form onSubmit={handleLookup} className="mt-4 space-y-3">
          <input
            value={propertyId}
            onChange={(e) => setPropertyId(e.target.value)}
            placeholder={t.propertyIdPlaceholder}
            className="w-full min-h-12 rounded-xl border border-[#D3D1C7] px-3"
            required
          />
          <button
            type="submit"
            className="w-full min-h-12 rounded-xl bg-[#0F6E56] font-medium text-white hover:bg-[#085041]"
            disabled={loading}
          >
            {loading ? t.lookingUp : t.lookup}
          </button>
        </form>

        {lookupError && <p className="mt-3 text-sm text-red-600">{lookupError}</p>}

        {property && !otpSent && (
          <div className="mt-4 rounded-xl border border-[#D3D1C7] bg-[#E1F5EE] p-4">
            <p className="font-medium">{property.propertyId}</p>
            <p className="text-sm text-[#5F5E5A]">{property.address}</p>
            <button
              onClick={sendOtp}
              className="mt-3 w-full min-h-12 rounded-xl bg-[#0F6E56] font-medium text-white hover:bg-[#085041]"
            >
              {t.sendDemoOtp}
            </button>
            <p className="mt-2 text-xs text-[#5F5E5A]">{t.demoOtpHint}</p>
          </div>
        )}

        {otpSent && property && (
          <form onSubmit={verifyOtp} className="mt-4 space-y-3">
            <input
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder={t.otpPlaceholder}
              maxLength={6}
              className="w-full min-h-12 rounded-xl border border-[#D3D1C7] px-3"
              required
            />
            <button
              type="submit"
              className="w-full min-h-12 rounded-xl bg-[#0F6E56] font-medium text-white hover:bg-[#085041]"
            >
              {t.verifyOtp}
            </button>
            {otpError && <p className="text-sm text-red-600">{otpError}</p>}
            <p className="text-xs text-[#5F5E5A]">{t.demoOtpNote}</p>
          </form>
        )}
      </div>
    </div>
  )
}
