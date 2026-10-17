import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { ClipboardList } from 'lucide-react'

const LOCAL = { field: { password: 'field123', role: 'field_officer', name: 'Field Officer' } }

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem('la_users') || '{}')
  } catch {
    return {}
  }
}

export default function LoginField() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  if (localStorage.getItem('isLoggedIn') === 'true') {
    return <Navigate to="/dashboard" replace />
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    const key = username.trim().toLowerCase()
    const account = LOCAL[key] || getUsers()[key]
    if (!account || account.password !== password || account.role !== 'field_officer') {
      setError('Invalid field officer credentials')
      return
    }
    localStorage.setItem('isLoggedIn', 'true')
    localStorage.setItem('role', 'field_officer')
    localStorage.setItem('userName', account.name)
    localStorage.setItem('username', key)
    navigate('/dashboard', { replace: true })
  }

  return (
    <div className="min-h-screen bg-amber-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex w-14 h-14 rounded-2xl bg-amber-600 items-center justify-center mb-4">
            <ClipboardList className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-slate-800">Field Officer Login</h1>
          <p className="text-sm text-slate-500 mt-1">Work updates · Stage progress</p>
        </div>
        <div className="bg-white rounded-2xl border p-6 sm:p-8 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-medium text-slate-500">Username</label>
              <input className="mt-1 w-full border rounded-lg px-3 py-2.5 text-sm" value={username} onChange={(e) => setUsername(e.target.value)} required />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-500">Password</label>
              <input type="password" className="mt-1 w-full border rounded-lg px-3 py-2.5 text-sm" value={password} onChange={(e) => setPassword(e.target.value)} required />
              <p className="text-right mt-1">
                <Link to="/forgot-password" className="text-xs text-indigo-600 hover:underline">Forgot password?</Link>
              </p>
            </div>
            {error && <div className="text-sm text-red-600 bg-red-50 p-2 rounded-lg">{error}</div>}
            <button type="submit" className="w-full bg-amber-600 text-white font-semibold py-2.5 rounded-lg">Field Sign in</button>
          </form>
          <div className="mt-5 text-xs bg-slate-50 p-3 rounded-lg">Demo: <b>field</b> / <b>field123</b></div>
          <p className="text-center mt-4 text-sm text-slate-500">
            <Link to="/login/admin" className="text-indigo-600 font-semibold">Admin</Link>
            {' · '}
            <Link to="/login/officer" className="text-indigo-600 font-semibold">Officer</Link>
          </p>
          <p className="text-center mt-2 text-xs">
            <Link to="/register/field" className="text-slate-500 hover:underline">Create field account</Link>
            {' · '}
            <Link to="/" className="text-slate-400 hover:underline">Home</Link>
          </p>
        </div>
      </div>
    </div>
  )
}