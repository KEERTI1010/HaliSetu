export function CitizenDashboard() {
  const id = sessionStorage.getItem('verifiedPropertyId')
  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#2C2C2A] p-6">
      <h1 className="text-2xl font-semibold">Citizen Dashboard</h1>
      <p className="mt-2 text-[#5F5E5A]">Verified property: {id}</p>
    </div>
  )
}
