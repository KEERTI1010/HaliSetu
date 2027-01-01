import { PropertyQrGenerator } from '../../features/employee/PropertyQrGenerator'

export function PropertyQrPage() {
  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#2C2C2A]">
      <main className="mx-auto max-w-3xl px-4 pb-28 pt-4">
        <PropertyQrGenerator />
      </main>
    </div>
  )
}
