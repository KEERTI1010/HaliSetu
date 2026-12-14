import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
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

const QR_ELEMENT_ID = 'employee-qr-reader'
// A Property ID is letters/digits in hyphen-separated segments (e.g. HS-DEMO-1001).
// Anything else — URLs, sentences, unrelated QR content — is rejected.
const PROPERTY_ID_PATTERN = /^[A-Z0-9]+(?:-[A-Z0-9]+)*$/

type CameraState = 'off' | 'starting' | 'on'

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

function cameraErrorMessage(error: unknown): string {
  const text = error instanceof Error ? `${error.name} ${error.message}` : String(error)
  if (/notallowed|permission|denied/i.test(text)) {
    return 'Camera permission was denied. Allow camera access in your browser settings, then tap “Start camera scan” again.'
  }
  if (/notfound|no camera|requested device not found/i.test(text)) {
    return 'No camera was found on this device. You can still enter a Property ID manually below.'
  }
  if (/notreadable|in use/i.test(text)) {
    return 'The camera is already in use by another app. Close that app and try again, or enter a Property ID manually below.'
  }
  if (/secure|https|getusermedia|not supported|undefined/i.test(text)) {
    return 'Camera access needs a secure connection (HTTPS or localhost) in a supported browser. You can still enter a Property ID manually below.'
  }
  return 'The camera could not be started. Check camera permission and try again, or enter a Property ID manually below.'
}

export function EmployeeScanPage({ employee }: { employee: Employee }) {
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
        setResult({ kind: 'invalid', message: 'Please enter a Property ID.' })
      } else if (!PROPERTY_ID_PATTERN.test(propertyId)) {
        setResult({
          kind: 'invalid',
          message: `"${propertyId}" is not a valid Property ID. A HalliSetu QR code contains only a Property ID such as HS-DEMO-1001 — URLs and other content are not accepted.`,
        })
      } else {
        const info = getPropertyInfo(propertyId)
        if (!info) {
          setResult({
            kind: 'invalid',
            message: `Property ${propertyId} does not exist in Demo Halli records. Check the QR code or ID and try again.`,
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
              title: 'No Team Assignment',
              message: `Property ${propertyId} exists, but it is not assigned to any Bill Collector on your team, so it is outside your supervised assignments. Supervisors can open only team-assigned properties. (Demo authorization — not production security.)`,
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
                    title: 'Access Denied',
                    message: `Property ${propertyId} is assigned to another employee, so its details are hidden. Bill Collectors can open only their own assigned properties. (Demo authorization — not production security.)`,
                  }
                : {
                    kind: 'denied',
                    title: 'Access Denied',
                    message: `Property ${propertyId} is not assigned to you, so its details are hidden. Bill Collectors can open only their own assigned properties. (Demo authorization — not production security.)`,
                  },
            )
          }
        }
      }

      setProcessing(false)
      busyRef.current = false
    },
    [stopCamera],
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
          setCameraError(cameraErrorMessage(error))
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
  }, [cameraState, resolveProperty])

  const handleStartCamera = () => {
    setResult({ kind: 'none' })
    setCameraError(null)
    processedRef.current = false
    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraError(
        'Camera access is not available in this browser, or needs a secure connection (HTTPS or localhost). You can still enter a Property ID manually below.',
      )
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
        to="/employee"
        className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[#D3D1C7] bg-white px-4 font-medium hover:border-[#0F6E56]"
      >
        <ArrowLeft size={18} aria-hidden="true" />
        Back to Today
      </Link>

      <div>
        <h1 className="text-xl font-semibold">Scan property QR</h1>
        <p className="text-sm text-[#5F5E5A]">
          Point the camera at a property QR code, or type the Property ID below.
        </p>
        <p className="mt-1 text-xs text-[#5F5E5A]">
          Demo authorization only: Bill Collectors can open only their own assigned properties;
          the Supervisor can open any team-assigned property. This is not production security.
        </p>
      </div>

      <section className="rounded-2xl border border-[#D3D1C7] bg-white p-4">
        {cameraState === 'off' ? (
          <div className="py-2 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E1F5EE] text-[#0F6E56]">
              <ScanLine size={28} aria-hidden="true" />
            </div>
            <p className="mt-3 font-semibold">Camera is off</p>
            <p className="mt-1 text-sm text-[#5F5E5A]">
              Camera permission is requested only when you start scanning.
            </p>
            <button
              type="button"
              onClick={handleStartCamera}
              disabled={processing}
              className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#0F6E56] px-4 font-medium text-white hover:bg-[#085041] disabled:opacity-50"
            >
              <Camera size={18} aria-hidden="true" />
              Start camera scan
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
                Starting camera… allow access if your browser asks.
              </p>
            )}
            {cameraState === 'on' && (
              <p className="mt-3 text-center text-sm text-[#5F5E5A]">
                Align a HalliSetu Property ID QR code (for example HS-DEMO-1001) inside the frame.
              </p>
            )}
            <button
              type="button"
              onClick={handleStopCamera}
              disabled={processing}
              className="mt-4 min-h-12 w-full rounded-xl border border-[#D3D1C7] px-4 font-medium hover:border-[#0F6E56] disabled:opacity-50 sm:w-auto"
            >
              Stop scanning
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
        <h2 className="font-semibold">Enter Property ID manually</h2>
        <form onSubmit={handleManualSubmit} className="mt-3 space-y-3">
          <div>
            <label
              htmlFor="scan-property-id"
              className="block text-xs font-medium text-[#5F5E5A]"
            >
              Property ID
            </label>
            <input
              id="scan-property-id"
              type="text"
              value={manualId}
              onChange={(e) => setManualId(e.target.value)}
              placeholder="e.g. HS-DEMO-1001"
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
            Find Property
          </button>
          <p className="text-xs text-[#5F5E5A]">
            Demo IDs: HS-DEMO-1001 to HS-DEMO-1008. Access depends on the demo role selected in
            the header.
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
          <p className="text-sm">Checking property…</p>
        </div>
      )}

      {result.kind === 'invalid' && (
        <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-4">
          <p className="font-semibold text-red-700">Invalid Property ID</p>
          <p className="mt-1 text-sm">{result.message}</p>
          <button
            type="button"
            onClick={clearResult}
            className="mt-3 min-h-12 rounded-xl border border-[#D3D1C7] bg-white px-4 font-medium hover:border-[#0F6E56]"
          >
            Try again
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
            Try again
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
