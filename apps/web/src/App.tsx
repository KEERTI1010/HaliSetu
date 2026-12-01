import { Routes, Route } from 'react-router-dom'
import { LandingPage } from './pages/public/LandingPage'
import { CitizenDashboard } from './pages/citizen/CitizenDashboard'
import { PaymentReview } from './pages/citizen/PaymentReview'
import { CorrectionRequest } from './pages/citizen/CorrectionRequest'
import { Complaints } from './pages/citizen/Complaints'
import { AssistedPayment } from './pages/citizen/AssistedPayment'
import { HelpFaq } from './pages/citizen/HelpFaq'
import { Notifications } from './pages/citizen/Notifications'
import { MyProperties } from './pages/citizen/MyProperties'
import { PaymentSuccess } from './pages/citizen/PaymentSuccess'
import { Receipt } from './pages/citizen/Receipt'
import { PropertyLookup } from './pages/citizen/PropertyLookup'
import { EmployeePage } from './pages/employee/EmployeePage'
import { AdminPage } from './pages/admin/AdminPage'
import { AuthPage } from './pages/auth/AuthPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/citizen/lookup" element={<PropertyLookup />} />
      <Route path="/citizen/dashboard" element={<CitizenDashboard />} />
      <Route path="/citizen/payment" element={<PaymentReview />} />
      <Route path="/citizen/payment/success" element={<PaymentSuccess />} />
      <Route path="/citizen/receipt/:transactionId" element={<Receipt />} />
      <Route path="/citizen/correction" element={<CorrectionRequest />} />
      <Route path="/citizen/complaints" element={<Complaints />} />
      <Route path="/citizen/assisted-payment" element={<AssistedPayment />} />
      <Route path="/citizen/help" element={<HelpFaq />} />
      <Route path="/citizen/notifications" element={<Notifications />} />
      <Route path="/citizen/properties" element={<MyProperties />} />
      <Route path="/employee/*" element={<EmployeePage />} />
      <Route path="/admin/*" element={<AdminPage />} />
      <Route path="/auth/*" element={<AuthPage />} />
    </Routes>
  )
}

export default App
