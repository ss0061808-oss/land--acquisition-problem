import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Landing from './pages/Landing'
import LoginAdmin from './pages/LoginAdmin'
import LoginOfficer from './pages/LoginOfficer'
import LoginField from './pages/LoginField'
import RegisterRole from './pages/RegisterRole'
import ForgotPassword from './pages/ForgotPassword'
import Dashboard from './pages/Dashboard'
import RiskAnalyzer from './pages/RiskAnalyzer'
import GeographicView from './pages/GeographicView'
import Analytics from './pages/Analytics'
import Projects from './pages/Projects'
import Recommendations from './pages/Recommendations'
import Reports from './pages/Reports'
import DataManagement from './pages/DataManagement'
import MLModel from './pages/MLModel'
import Help from './pages/Help'
import Profile from './pages/Profile'
import NotFound from './pages/NotFound'

function ProtectedRoute({ children }) {
  if (localStorage.getItem('isLoggedIn') !== 'true') {
    return <Navigate to="/" replace />
  }
  return children
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login/admin" element={<LoginAdmin />} />
      <Route path="/login/officer" element={<LoginOfficer />} />
      <Route path="/login/field" element={<LoginField />} />
      <Route path="/login" element={<Navigate to="/login/officer" replace />} />
      <Route path="/register/:roleKey" element={<RegisterRole />} />
      <Route path="/register" element={<Navigate to="/register/officer" replace />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      <Route
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/prediction" element={<RiskAnalyzer />} />
        <Route path="/gis" element={<GeographicView />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/recommendations" element={<Recommendations />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/data" element={<DataManagement />} />
        <Route path="/ml" element={<MLModel />} />
        <Route path="/help" element={<Help />} />
        <Route path="/profile" element={<Profile />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}