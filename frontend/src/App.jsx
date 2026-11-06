import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Register from './pages/Register'
import ForgotPassword from './pages/ForgotPassword'
import Dashboard from './pages/Dashboard'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import RiskAnalyzer from './pages/RiskAnalyzer'
import GeographicView from './pages/GeographicView'
import Analytics from './pages/Analytics'
import Recommendations from './pages/Recommendations'
import Reports from './pages/Reports'
import DataManagement from './pages/DataManagement'
import MLModel from './pages/MLModel'
import Help from './pages/Help'
import Profile from './pages/Profile'
import UserManagement from './pages/UserManagement'
import NotFound from './pages/NotFound'
import Team from './pages/Team'

function ProtectedRoute({ children }) {
  if (localStorage.getItem('isLoggedIn') !== 'true') {
    return <Navigate to="/login" replace />
  }
  return children
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/team" element={<Team />} />

      <Route
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:id" element={<ProjectDetail />} />
        <Route path="/prediction" element={<RiskAnalyzer />} />
        <Route path="/gis" element={<GeographicView />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/recommendations" element={<Recommendations />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/data" element={<DataManagement />} />
        <Route path="/users" element={<UserManagement />} />
        <Route path="/ml" element={<MLModel />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/help" element={<Help />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}