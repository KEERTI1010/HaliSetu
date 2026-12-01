export function HelpFaq() {
  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#2C2C2A] p-4">
      <div className="max-w-2xl mx-auto space-y-4">
        <h1 className="text-2xl font-semibold">Help & FAQ</h1>
        <div className="rounded-2xl border border-[#D3D1C7] bg-white p-5 space-y-3 text-sm">
          <p><strong>How to find property?</strong> Enter Property ID on lookup page.</p>
          <p><strong>OTP verification?</strong> Demo OTP is 123456.</p>
          <p><strong>Tax dues?</strong> Dashboard shows assessed, paid, outstanding.</p>
          <p><strong>Payments?</strong> Simulated only, no real money.</p>
          <p><strong>Receipts?</strong> Download from receipt page.</p>
          <p><strong>Corrections/Complaints?</strong> Use respective pages.</p>
        </div>
        <p className="text-xs text-[#5F5E5A]">Demo contact: demo@hallisetu.example (fictional)</p>
      </div>
    </div>
  )
}
