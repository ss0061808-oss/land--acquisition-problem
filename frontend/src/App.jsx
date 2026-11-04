import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Register from './pages/Register'
import RegisterRole from './pages/RegisterRole'
import ForgotPassword from './pages/ForgotPassword'
import VerifyOtp from './pages/VerifyOtp'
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
import Team from './pages/Team'
import Watchlist from './pages/Watchlist'
import Briefing from './pages/Briefing'
import UserManagement from './pages/UserManagement'

function ProtectedRoute({ children }) {
  if (localStorage.getItem('isLoggedIn') !== 'true') {
    return <Navigate to="/login" replace />
  }
  return children
}

export default function App() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/login/admin" element={<Login />} />
      <Route path="/login/officer" element={<Login />} />
      <Route path="/login/field" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/register/:roleKey" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/verify-otp" element={<VerifyOtp />} />
      <Route path="/team" element={<Team />} />

      {/* Protected app */}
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
        <Route path="/users" element={<UserManagement />} />
        <Route path="/watchlist" element={<Watchlist />} />
        <Route path="/briefing" element={<Briefing />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}