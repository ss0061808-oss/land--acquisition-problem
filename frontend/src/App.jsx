import CreateProject from './pages/CreateProject'
import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import RiskAnalyzer from './pages/RiskAnalyzer'
import GeographicView from './pages/GeographicView'
import Analytics from './pages/Analytics'
import Projects from './pages/Projects'
import Recommendations from './pages/Recommendations'
import Reports from './pages/Reports'
import DataManagement from './pages/DataManagement'
import MLModel from './pages/MLModel'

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

      {/* Protected app shell */}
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
        <Route path="/create-project" element={<CreateProject />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
