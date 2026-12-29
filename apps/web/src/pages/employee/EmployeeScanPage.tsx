import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Html5Qrcode } from 'html5-qrcode'
import { ArrowLeft, Camera, Lock, ScanLine } from 'lucide-react'
import {
  assignedVisits,
  employees,
  getPropertyInfo,
  type AssignedVisit,
  type Employee,
  type EmployeePropertyInfo,
} from '../../features/employee/mockEmployeeData'
import { PropertyDetailPanel } from '../../features/employee/PropertyDetailPanel'
import { useLanguage } from '../../context/LanguageContext.tsx'
import { employeeTranslations } from '../../locales/employeeTranslations'

const QR_ELEMENT_ID = 'employee-qr-reader'
// A Property ID is letters/digits in hyphen-separated segments (e.g. HS-DEMO-1001).
// Anything else — URLs, sentences, unrelated QR content — is rejected.
const PROPERTY_ID_PATTERN = /^[A-Z0-9]+(?:-[A-Z0-9]+)*$/

type CameraState = 'off' | 'starting' | 'on'

type ScanText = (typeof employeeTranslations)['en']

type ScanResult =
  | { kind: 'none' }
  | { kind: 'invalid'; message: string }
  | { kind: 'denied'; title: string; message: string }
  | {
      kind: 'success'
      visit: AssignedVisit
      property: EmployeePropertyInfo
      collectorName: string
    }

function cameraErrorMessage(error: unknown, t: ScanText): string {
  const text = error instanceof Error ? `${error.name} ${error.message}` : String(error)
  if (/notallowed|permission|denied/i.test(text)) {
    return t.scan.cameraPermissionDenied
  }
  if (/notfound|no camera|requested device not found/i.test(text)) {
    return t.scan.noCameraMessage
  }
  if (/notreadable|in use/i.test(text)) {
    return t.scan.cameraInUseMessage
  }
  if (/secure|https|getusermedia|not supported|undefined/i.test(text)) {
    return t.scan.insecureConnectionMessage
  }
  return t.scan.cameraStartFailedMessage
}

export function EmployeeScanPage({ employee }: { employee: Employee }) {
  const { lang } = useLanguage()
  const t = employeeTranslations[lang]
  const [searchParams] = useSearchParams()
  const employeeId = searchParams.get('employeeId')
  const to = employeeId ? `/employee?employeeId=${encodeURIComponent(employeeId)}` : '/employee'
  const [cameraState, setCameraState] = useState<CameraState>('off')
  const [cameraError, setCameraError] = useState<string | null>(null)
  const [processing, setProcessing] = useState(false)
  const [manualId, setManualId] = useState('')
  const [result, setResult] = useState<ScanResult>({ kind: 'none' })

  const scannerRef = useRef<Html5Qrcode | null>(null)
  const scanRunRef = useRef(0)
  const processedRef = useRef(false)
  const busyRef = useRef(false)

  const employeeRef = useRef(employee)
  useEffect(() => {
    employeeRef.current = employee
  }, [employee])

  const stopCamera = useCallback(async () => {
    const scanner = scannerRef.current
    if (!scanner) return
    scannerRef.current = null
    try {
      await scanner.stop()
    } catch {
      // Scanner was not running (already stopped or never started).
    }
    try {
      await scanner.clear()
    } catch {
      // Container already clean.
    }
  }, [])

  // Stop camera tracks when leaving the page / unmounting.
  useEffect(() => {
    return () => {
      scanRunRef.current += 1
      void stopCamera()
    }
  }, [stopCamera])

  const resolveProperty = useCallback(
    async (rawValue: string) => {
      if (busyRef.current) return
      busyRef.current = true
      setProcessing(true)
      setResult({ kind: 'none' })
      setCameraError(null)
      await stopCamera()
      setCameraState('off')

      const propertyId = rawValue.trim().toUpperCase()
      const currentEmployee = employeeRef.current

      if (!propertyId) {
        setResult({ kind: 'invalid', message: t.scan.emptyIdMessage })
      } else if (!PROPERTY_ID_PATTERN.test(propertyId)) {
        setResult({
          kind: 'invalid',
          message: t.scan.invalidIdMessage.replace('{value}', propertyId),
        })
      } else {
        const info = getPropertyInfo(propertyId)
        if (!info) {
          setResult({
            kind: 'invalid',
            message: t.scan.propertyNotFoundMessage.replace('{id}', propertyId),
          })
        } else if (currentEmployee.role === 'Supervisor') {
          const visit = assignedVisits.find((v) => v.propertyId === propertyId)
          if (visit) {
            const collector = employees.find((e) => e.id === visit.collectorId)
            setResult({
              kind: 'success',
              visit,
              property: info,
              collectorName: collector?.name ?? visit.collectorId,
            })
          } else {
            setResult({
              kind: 'denied',
              title: t.scan.noTeamAssignmentTitle,
              message: t.scan.noTeamAssignmentMessage.replace('{id}', propertyId),
            })
          }
        } else {
          const visit = assignedVisits.find(
            (v) => v.propertyId === propertyId && v.collectorId === currentEmployee.id,
          )
          if (visit) {
            setResult({
              kind: 'success',
              visit,
              property: info,
              collectorName: currentEmployee.name,
            })
          } else {
            const otherVisit = assignedVisits.find((v) => v.propertyId === propertyId)
            setResult(
              otherVisit
                ? {
                    kind: 'denied',
                    title: t.scan.accessDeniedTitle,
                    message: t.scan.accessDeniedOther.replace('{id}', propertyId),
                  }
                : {
                    kind: 'denied',
                    title: t.scan.accessDeniedTitle,
                    message: t.scan.accessDeniedNotAssigned.replace('{id}', propertyId),
                  },
            )
          }
        }
      }

      setProcessing(false)
      busyRef.current = false
    },
    [stopCamera, t],
  )

  // Start the camera only after the employee presses the Start button
  // (this effect runs when cameraState becomes 'starting').
  useEffect(() => {
    if (cameraState !== 'starting') return
    const runId = ++scanRunRef.current
    let cancelled = false

    const startScanner = async () => {
      const scanner = new Html5Qrcode(QR_ELEMENT_ID)
      scannerRef.current = scanner
      try {
        await scanner.start(
          { facingMode: 'environment' },
          { fps: 10, qrbox: { width: 240, height: 240 } },
          (decodedText) => {
            if (processedRef.current) return
            processedRef.current = true
            void resolveProperty(decodedText)
          },
          () => {
            // Called for every frame without a QR code — ignore.
          },
        )
      } catch (error) {
        if (scannerRef.current === scanner) scannerRef.current = null
        try {
          await scanner.clear()
        } catch {
          // Ignore cleanup errors.
        }
          if (!cancelled && scanRunRef.current === runId) {
            setCameraError(cameraErrorMessage(error, t))
            setCameraState('off')
          }
        return
      }

      if (cancelled || scanRunRef.current !== runId) {
        // Stopped or navigated away while permission/start was pending.
        if (scannerRef.current === scanner) scannerRef.current = null
        try {
          await scanner.stop()
        } catch {
          // Ignore cleanup errors.
        }
        try {
          await scanner.clear()
        } catch {
          // Ignore cleanup errors.
        }
        return
      }
      setCameraState('on')
    }

    void startScanner()
    return () => {
      cancelled = true
    }
  }, [cameraState, resolveProperty, t])

  const handleStartCamera = () => {
    setResult({ kind: 'none' })
    setCameraError(null)
    processedRef.current = false
    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraError(t.scan.cameraUnavailableMessage)
      return
    }
    setCameraState('starting')
  }

  const handleStopCamera = () => {
    scanRunRef.current += 1
    processedRef.current = true
    void (async () => {
      await stopCamera()
      setCameraState('off')
    })()
  }

  const handleManualSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    processedRef.current = true
    void resolveProperty(manualId)
  }

  const clearResult = () => setResult({ kind: 'none' })
  const isSupervisor = employee.role === 'Supervisor'

  return (
    <div className="space-y-4">
      <Link
        to={to}
        className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[#D3D1C7] bg-white px-4 font-medium hover:border-[#0F6E56]"
      >
        <ArrowLeft size={18} aria-hidden="true" />
        {t.scan.backToToday}
      </Link>

      <div>
        <h1 className="text-xl font-semibold">{t.scan.title}</h1>
        <p className="text-sm text-[#5F5E5A]">
          {t.scan.subtitle}
        </p>
        <p className="mt-1 text-xs text-[#5F5E5A]">
          {t.scan.authNote}
        </p>
      </div>

      <section className="rounded-2xl border border-[#D3D1C7] bg-white p-4">
        {cameraState === 'off' ? (
          <div className="py-2 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E1F5EE] text-[#0F6E56]">
              <ScanLine size={28} aria-hidden="true" />
            </div>
            <p className="mt-3 font-semibold">{t.scan.cameraOffTitle}</p>
            <p className="mt-1 text-sm text-[#5F5E5A]">
              {t.scan.cameraOffSub}
            </p>
            <button
              type="button"
              onClick={handleStartCamera}
              disabled={processing}
              className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#0F6E56] px-4 font-medium text-white hover:bg-[#085041] disabled:opacity-50"
            >
              <Camera size={18} aria-hidden="true" />
              {t.scan.startCamera}
            </button>
          </div>
        ) : (
          <div>
            <div
              id={QR_ELEMENT_ID}
              className={`mx-auto w-full max-w-sm overflow-hidden rounded-xl ${
                cameraState === 'starting' ? 'min-h-60' : ''
              }`}
            />
            {cameraState === 'starting' && (
              <p className="mt-3 flex items-center justify-center gap-2 text-sm text-[#5F5E5A]">
                <span
                  className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-[#D3D1C7] border-t-[#0F6E56]"
                  aria-hidden="true"
                />
                {t.scan.startingNote}
              </p>
            )}
            {cameraState === 'on' && (
              <p className="mt-3 text-center text-sm text-[#5F5E5A]">
                {t.scan.alignHint}
              </p>
            )}
            <button
              type="button"
              onClick={handleStopCamera}
              disabled={processing}
              className="mt-4 min-h-12 w-full rounded-xl border border-[#D3D1C7] px-4 font-medium hover:border-[#0F6E56] disabled:opacity-50 sm:w-auto"
            >
              {t.scan.stopScanning}
            </button>
          </div>
        )}

        {cameraError && (
          <div
            role="alert"
            className="mt-3 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
          >
            {cameraError}
          </div>
        )}
      </section>

      <section className="rounded-2xl border border-[#D3D1C7] bg-white p-4">
        <h2 className="font-semibold">{t.scan.manualTitle}</h2>
        <form onSubmit={handleManualSubmit} className="mt-3 space-y-3">
          <div>
            <label
              htmlFor="scan-property-id"
              className="block text-xs font-medium text-[#5F5E5A]"
            >
              {t.scan.manualLabel}
            </label>
            <input
              id="scan-property-id"
              type="text"
              value={manualId}
              onChange={(e) => setManualId(e.target.value)}
              placeholder={t.scan.manualPlaceholder}
              autoComplete="off"
              disabled={processing}
              className="mt-1 min-h-12 w-full rounded-xl border border-[#D3D1C7] bg-white px-3 disabled:opacity-50"
            />
          </div>
          <button
            type="submit"
            disabled={processing}
            className="min-h-12 w-full rounded-xl bg-[#0F6E56] px-4 font-medium text-white hover:bg-[#085041] disabled:opacity-50"
          >
            {t.scan.findProperty}
          </button>
          <p className="text-xs text-[#5F5E5A]">
            {t.scan.demoIdsNote}
          </p>
        </form>
      </section>

      {processing && (
        <div
          role="status"
          className="flex items-center gap-3 rounded-2xl border border-[#D3D1C7] bg-white p-4"
        >
          <span
            className="inline-block h-5 w-5 shrink-0 animate-spin rounded-full border-2 border-[#D3D1C7] border-t-[#0F6E56]"
            aria-hidden="true"
          />
          <p className="text-sm">{t.scan.checking}</p>
        </div>
      )}

      {result.kind === 'invalid' && (
        <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-4">
          <p className="font-semibold text-red-700">{t.scan.invalidTitle}</p>
          <p className="mt-1 text-sm">{result.message}</p>
          <button
            type="button"
            onClick={clearResult}
            className="mt-3 min-h-12 rounded-xl border border-[#D3D1C7] bg-white px-4 font-medium hover:border-[#0F6E56]"
          >
            {t.scan.tryAgain}
          </button>
        </div>
      )}

      {result.kind === 'denied' && (
        <div role="alert" className="rounded-2xl border border-amber-200 bg-[#FDF6E9] p-4">
          <p className="flex items-center gap-2 font-semibold text-[#A65E00]">
            <Lock size={18} aria-hidden="true" />
            {result.title}
          </p>
          <p className="mt-1 text-sm">{result.message}</p>
          <button
            type="button"
            onClick={clearResult}
            className="mt-3 min-h-12 rounded-xl border border-white bg-white px-4 font-medium shadow-sm hover:border-[#0F6E56]"
          >
            {t.scan.tryAgain}
          </button>
        </div>
      )}

      {result.kind === 'success' && (
        <PropertyDetailPanel
          visit={result.visit}
          property={result.property}
          collectorName={result.collectorName}
          canRecordVisit={!isSupervisor}
          onClose={clearResult}
        />
      )}
    </div>
  )
}
