import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Activity } from 'lucide-react'

const BUILTIN = {
  admin: { password: 'admin123', role: 'admin', name: 'Admin Officer' },
  user: { password: 'user123', role: 'user', name: 'Field User' },
}

function getRegisteredUsers() {
  try {
    return JSON.parse(localStorage.getItem('la_users') || '{}')
  } catch {
    return {}
  }
}

export default function Login() {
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
    const registered = getRegisteredUsers()
    const account = BUILTIN[key] || registered[key]

    if (!account || account.password !== password) {
      setError('Invalid username or password')
      return
    }

    localStorage.setItem('isLoggedIn', 'true')
    localStorage.setItem('role', account.role)
    localStorage.setItem('userName', account.name)
    localStorage.setItem('username', key)
    navigate('/dashboard', { replace: true })
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link
            to="/"
            className="inline-flex w-14 h-14 rounded-2xl bg-indigo-600 items-center justify-center mb-4 shadow-lg shadow-indigo-500/30"
          >
            <Activity className="w-7 h-7 text-white" />
          </Link>
          <h1 className="text-2xl font-bold text-slate-800">LA Predict</h1>
          <p className="text-sm text-slate-500 mt-1">
            Land Acquisition Delay Predictive Analytics
          </p>
          <p className="text-xs text-slate-400 mt-1">
            SIH 2026 · Government Decision Support
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-lg font-semibold text-slate-800 mb-1">Sign in</h2>
          <p className="text-xs text-slate-500 mb-6">
            Admin, User, or your registered account
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-medium text-slate-500">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin / user / your username"
                className="mt-1 w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
                required
              />
            </div>

            <div>
              <label className="text-xs font-medium text-slate-500">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="mt-1 w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
                required
              />
            </div>

            {error && (
              <div className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2.5 rounded-lg transition-colors"
            >
              Sign in
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-100">
            <p className="text-[11px] font-semibold text-slate-500 uppercase mb-2">
              Demo credentials
            </p>
            <div className="text-xs text-slate-600 space-y-1.5 bg-slate-50 rounded-lg p-3 border border-slate-100">
              <p>
                <span className="font-semibold text-slate-700">Admin:</span> admin / admin123
              </p>
              <p>
                <span className="font-semibold text-slate-700">User:</span> user / user123
              </p>
            </div>
          </div>

          <p className="text-center mt-5 text-sm text-slate-500">
            New here?{' '}
            <Link
              to="/register"
              className="text-indigo-600 font-semibold hover:underline"
            >
              Create account
            </Link>
          </p>

          <p className="text-center mt-2">
            <Link to="/" className="text-xs text-indigo-600 hover:underline">
              ← Back to website
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}