import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { FolderKanban } from 'lucide-react'

const LOCAL = { officer: { password: 'officer123', role: 'project_officer', name: 'Project Officer' } }

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem('la_users') || '{}')
  } catch {
    return {}
  }
}

export default function LoginOfficer() {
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
    if (!account || account.password !== password || account.role !== 'project_officer') {
      setError('Invalid officer credentials')
      return
    }
    localStorage.setItem('isLoggedIn', 'true')
    localStorage.setItem('role', 'project_officer')
    localStorage.setItem('userName', account.name)
    localStorage.setItem('username', key)
    navigate('/dashboard', { replace: true })
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex w-14 h-14 rounded-2xl bg-emerald-600 items-center justify-center mb-4">
            <FolderKanban className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-slate-800">Project Officer Login</h1>
          <p className="text-sm text-slate-500 mt-1">Add projects · AI prediction</p>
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
            <button type="submit" className="w-full bg-emerald-600 text-white font-semibold py-2.5 rounded-lg">Officer Sign in</button>
          </form>
          <div className="mt-5 text-xs bg-slate-50 p-3 rounded-lg">Demo: <b>officer</b> / <b>officer123</b></div>
          <p className="text-center mt-4 text-sm text-slate-500">
            <Link to="/login/admin" className="text-indigo-600 font-semibold">Admin</Link>
            {' · '}
            <Link to="/login/field" className="text-indigo-600 font-semibold">Field</Link>
          </p>
          <p className="text-center mt-2 text-xs">
            <Link to="/register/officer" className="text-slate-500 hover:underline">Create officer account</Link>
            {' · '}
            <Link to="/" className="text-slate-400 hover:underline">Home</Link>
          </p>
        </div>
      </div>
    </div>
  )
}