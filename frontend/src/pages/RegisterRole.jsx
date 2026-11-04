import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { Activity } from 'lucide-react'

const ROLE_META = {
  admin: {
    title: 'Create Admin Account',
    role: 'admin',
    color: 'bg-[#000080]',
    loginPath: '/login/admin',
    note: 'Full access — Data, ML, all modules',
  },
  officer: {
    title: 'Create Project Officer Account',
    role: 'project_officer',
    color: 'bg-[#000080]',
    loginPath: '/login/officer',
    note: 'Add projects and run AI predictions',
  },
  field: {
    title: 'Create Field Officer Account',
    role: 'field_officer',
    color: 'bg-[#000080]',
    loginPath: '/login/field',
    note: 'Submit work updates on projects',
  },
}

export default function RegisterRole() {
  const { roleKey } = useParams()
  const meta = ROLE_META[roleKey] || ROLE_META.officer
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')

  if (localStorage.getItem('isLoggedIn') === 'true') {
    return <Navigate to="/dashboard" replace />
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    const u = username.trim().toLowerCase()
    const n = name.trim()
    const em = email.trim().toLowerCase()
    const ph = phone.trim().replace(/\s/g, '')

    if (!n || !u || !em || !ph || !password) {
      setError('Fill all fields including email and mobile')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) {
      setError('Enter a valid email address')
      return
    }
    if (!/^[6-9]\d{9}$/.test(ph)) {
      setError('Enter valid 10-digit Indian mobile number')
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

    const users = JSON.parse(localStorage.getItem('la_users') || '{}')
    if (users[u]) {
      setError('Username already exists')
      return
    }

    sessionStorage.setItem(
      'la_pending_user',
      JSON.stringify({
        username: u,
        password,
        role: meta.role,
        name: n,
        email: em,
        phone: ph,
      })
    )

    const q = new URLSearchParams({
      email: em,
      phone: ph,
      purpose: 'register',
      next: meta.loginPath,
    })
    navigate(`/verify-otp?${q.toString()}`)
  }

  return (
    <div className="min-h-screen bg-[#f0f0f0] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded border border-slate-300 shadow-sm p-5 sm:p-6">
        <div className="text-center mb-5">
          <div
            className={`inline-flex w-12 h-12 rounded-full ${meta.color} border-2 border-[#FF9933] items-center justify-center mb-3`}
          >
            <Activity className="w-6 h-6 text-amber-400" />
          </div>
          <h1 className="text-lg font-bold text-[#000080]">{meta.title}</h1>
          <p className="text-xs text-slate-500 mt-1">{meta.note}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="text-xs font-semibold text-slate-600">Full name</label>
            <input
              className="mt-1 w-full border border-slate-300 rounded px-3 py-2.5 text-sm"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-600">Username</label>
            <input
              className="mt-1 w-full border border-slate-300 rounded px-3 py-2.5 text-sm"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-600">Email ID</label>
            <input
              type="email"
              className="mt-1 w-full border border-slate-300 rounded px-3 py-2.5 text-sm"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              required
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-600">Mobile number</label>
            <input
              inputMode="numeric"
              className="mt-1 w-full border border-slate-300 rounded px-3 py-2.5 text-sm"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
              placeholder="10-digit mobile"
              required
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-600">Password</label>
            <input
              type="password"
              className="mt-1 w-full border border-slate-300 rounded px-3 py-2.5 text-sm"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-600">Confirm password</label>
            <input
              type="password"
              className="mt-1 w-full border border-slate-300 rounded px-3 py-2.5 text-sm"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              required
            />
          </div>
          {error && (
            <div className="text-sm text-red-700 bg-red-50 border border-red-100 rounded px-3 py-2">{error}</div>
          )}
          <button type="submit" className={`w-full ${meta.color} text-white font-semibold py-2.5 rounded text-sm`}>
            Continue to OTP verification
          </button>
        </form>

        <p className="text-center mt-4 text-sm text-slate-500">
          Already have account?{' '}
          <Link to={meta.loginPath} className="text-[#000080] font-semibold">
            Sign in
          </Link>
        </p>
        <p className="text-center mt-2">
          <Link to="/" className="text-xs text-slate-400 hover:underline">
            ← Home
          </Link>
        </p>
      </div>
    </div>
  )
}