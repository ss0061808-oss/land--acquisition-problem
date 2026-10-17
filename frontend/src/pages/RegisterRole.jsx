import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { Activity } from 'lucide-react'

const ROLE_META = {
  admin: {
    title: 'Create Admin Account',
    role: 'admin',
    color: 'bg-indigo-600',
    loginPath: '/login/admin',
    note: 'Full access — Data, ML, all modules',
  },
  officer: {
    title: 'Create Project Officer Account',
    role: 'project_officer',
    color: 'bg-emerald-600',
    loginPath: '/login/officer',
    note: 'Add projects and run AI predictions',
  },
  field: {
    title: 'Create Field Officer Account',
    role: 'field_officer',
    color: 'bg-amber-600',
    loginPath: '/login/field',
    note: 'Submit work updates on projects',
  },
}

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem('la_users') || '{}')
  } catch {
    return {}
  }
}

function saveUsers(users) {
  localStorage.setItem('la_users', JSON.stringify(users))
}

export default function RegisterRole() {
  const { roleKey } = useParams()
  const meta = ROLE_META[roleKey] || ROLE_META.officer
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  if (localStorage.getItem('isLoggedIn') === 'true') {
    return <Navigate to="/dashboard" replace />
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    const u = username.trim().toLowerCase()
    const n = name.trim()
    if (!n || !u || !password) {
      setError('Fill all fields')
      return
    }
    if (password.length < 6) {
      setError('Password min 6 characters')
      return
    }
    if (password !== confirm) {
      setError('Passwords do not match')
      return
    }
    if (['admin', 'officer', 'field', 'user'].includes(u)) {
      setError('Username reserved')
      return
    }
    const users = getUsers()
    if (users[u]) {
      setError('Username already exists')
      return
    }
    users[u] = { password, role: meta.role, name: n }
    saveUsers(users)
    setSuccess(true)
    setTimeout(() => navigate(meta.loginPath, { replace: true }), 1000)
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl border p-6 sm:p-8 shadow-sm">
        <div className="text-center mb-6">
          <div className={`inline-flex w-12 h-12 rounded-xl ${meta.color} items-center justify-center mb-3`}>
            <Activity className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-lg font-bold text-slate-800">{meta.title}</h1>
          <p className="text-xs text-slate-500 mt-1">{meta.note}</p>
        </div>
        {success ? (
          <div className="text-sm text-emerald-700 bg-emerald-50 p-3 rounded-lg text-center">
            Account created. Redirecting…
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="text-xs text-slate-500">Full name</label>
              <input className="mt-1 w-full border rounded-lg px-3 py-2 text-sm" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div>
              <label className="text-xs text-slate-500">Username</label>
              <input className="mt-1 w-full border rounded-lg px-3 py-2 text-sm" value={username} onChange={(e) => setUsername(e.target.value)} required />
            </div>
            <div>
              <label className="text-xs text-slate-500">Password</label>
              <input type="password" className="mt-1 w-full border rounded-lg px-3 py-2 text-sm" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <div>
              <label className="text-xs text-slate-500">Confirm password</label>
              <input type="password" className="mt-1 w-full border rounded-lg px-3 py-2 text-sm" value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
            </div>
            {error && <div className="text-sm text-red-600 bg-red-50 p-2 rounded-lg">{error}</div>}
            <button type="submit" className={`w-full ${meta.color} text-white font-semibold py-2.5 rounded-lg`}>
              Create account
            </button>
          </form>
        )}
        <p className="text-center mt-4 text-sm text-slate-500">
          Already have account?{' '}
          <Link to={meta.loginPath} className="text-indigo-600 font-semibold">Sign in</Link>
        </p>
        <p className="text-center mt-2">
          <Link to="/" className="text-xs text-slate-400 hover:underline">← Home</Link>
        </p>
      </div>
    </div>
  )
}