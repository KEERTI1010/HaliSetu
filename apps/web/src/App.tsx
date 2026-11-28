import { Routes, Route } from 'react-router-dom'
import { LandingPage } from './pages/public/LandingPage'
import { CitizenPage } from './pages/citizen/CitizenPage'
import { EmployeePage } from './pages/employee/EmployeePage'
import { AdminPage } from './pages/admin/AdminPage'
import { AuthPage } from './pages/auth/AuthPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/citizen/*" element={<CitizenPage />} />
      <Route path="/employee/*" element={<EmployeePage />} />
      <Route path="/admin/*" element={<AdminPage />} />
      <Route path="/auth/*" element={<AuthPage />} />
    </Routes>
  )
}

export default App
