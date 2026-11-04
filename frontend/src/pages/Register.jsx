import { useMemo, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Activity, RefreshCw } from 'lucide-react'

const ADMIN_ACCESS_CODE = 'SIH26017-ADMIN'

function newCaptcha() {
  const a = Math.floor(Math.random() * 8) + 2
  const b = Math.floor(Math.random() * 8) + 1
  return { a, b, answer: a + b }
}

export default function Register() {
  const navigate = useNavigate()
  const [role, setRole] = useState('project_officer')
  const [name, setName] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [adminCode, setAdminCode] = useState('')
  const [captcha, setCaptcha] = useState(() => newCaptcha())
  const [captchaInput, setCaptchaInput] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  const captchaQuestion = useMemo(() => `What is ${captcha.a} + ${captcha.b}?`, [captcha])

  if (localStorage.getItem('isLoggedIn') === 'true') {
    return <Navigate to="/dashboard" replace />
  }

  const refreshCaptcha = () => {
    setCaptcha(newCaptcha())
    setCaptchaInput('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    const u = username.trim().toLowerCase()
    const n = name.trim()

    if (!n || !u || !password) {
      setError('Fill name, username and password')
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
      setError('This username is reserved for system demo accounts')
      return
    }
    if (String(captchaInput).trim() === '') {
      setError('Please solve the CAPTCHA')
      return
    }
    if (Number(captchaInput) !== captcha.answer) {
      setError('CAPTCHA incorrect. Try again.')
      refreshCaptcha()
      return
    }
    if (role === 'admin' && adminCode.trim() !== ADMIN_ACCESS_CODE) {
      setError('Invalid Admin access code.')
      refreshCaptcha()
      return
    }

    let users = {}
    try {
      users = JSON.parse(localStorage.getItem('la_users') || '{}')
    } catch (_) {}
    if (users[u]) {
      setError('Username already exists')
      refreshCaptcha()
      return
    }

    users[u] = {
      password,
      role,
      name: n,
      createdAt: new Date().toISOString(),
      adminVerified: role === 'admin',
    }
    localStorage.setItem('la_users', JSON.stringify(users))
    setDone(true)
    setTimeout(() => navigate('/login', { replace: true }), 1200)
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <div className="bg-[#000080] text-white text-[11px] px-3 py-1.5 text-center">
        Create account · CAPTCHA protected
      </div>
      <div className="h-1.5 flex">
        <div className="flex-1 bg-[#FF9933]" />
        <div className="flex-1 bg-white" />
        <div className="flex-1 bg-[#138808]" />
      </div>

      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white border border-slate-200 rounded-lg shadow-sm p-5 sm:p-6">
          <div className="text-center mb-5">
            <div className="inline-flex w-12 h-12 rounded-full bg-[#000080] border-2 border-[#FF9933] items-center justify-center mb-3">
              <Activity className="w-6 h-6 text-amber-400" />
            </div>
            <h1 className="text-lg font-bold text-[#000080]">Create account</h1>
          </div>

          {done ? (
            <p className="text-center text-sm text-emerald-700 font-medium py-6">
              Account created. Redirecting to login…
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-600">Role</label>
                <select
                  value={role}
                  onChange={(e) => {
                    setRole(e.target.value)
                    setAdminCode('')
                    setError('')
                  }}
                  className="mt-1 w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm bg-white"
                >
                  <option value="project_officer">Project Officer</option>
                  <option value="field_officer">Field Officer</option>
                  <option value="admin">Administrator (restricted)</option>
                </select>
              </div>

              {role === 'admin' && (
                <div className="border border-amber-200 bg-amber-50 rounded-lg p-3 space-y-2">
                  <p className="text-[11px] font-semibold text-amber-900">Admin access code</p>
                  <input
                    type="password"
                    className="w-full border border-amber-300 rounded-lg px-3 py-2.5 text-sm bg-white"
                    value={adminCode}
                    onChange={(e) => setAdminCode(e.target.value)}
                    placeholder="SIH26017-ADMIN"
                    required
                  />
                </div>
              )}

              <div>
                <label className="text-xs font-semibold text-slate-600">Full name</label>
                <input className="mt-1 w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm" value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600">Username</label>
                <input className="mt-1 w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm" value={username} onChange={(e) => setUsername(e.target.value)} required />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600">Password</label>
                <input type="password" className="mt-1 w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600">Confirm password</label>
                <input type="password" className="mt-1 w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm" value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
              </div>

              <div className="border border-slate-200 bg-slate-50 rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs font-bold text-slate-700">CAPTCHA verification</p>
                  <button type="button" onClick={refreshCaptcha} className="text-[11px] text-[#000080] font-semibold inline-flex items-center gap-1">
                    <RefreshCw size={12} /> Refresh
                  </button>
                </div>
                <p className="text-sm font-mono font-semibold bg-white border border-slate-200 rounded px-3 py-2 inline-block">
                  {captchaQuestion}
                </p>
                <input
                  inputMode="numeric"
                  className="mt-2 w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm"
                  value={captchaInput}
                  onChange={(e) => setCaptchaInput(e.target.value.replace(/[^\d]/g, ''))}
                  placeholder="Enter answer"
                  required
                />
              </div>

              {error && (
                <div className="text-sm text-red-700 bg-red-50 border border-red-100 rounded-lg px-3 py-2">{error}</div>
              )}

              <button type="submit" className="w-full bg-[#000080] text-white font-semibold py-2.5 rounded-lg text-sm">
                Create account
              </button>
            </form>
          )}

          <p className="text-center mt-4 text-sm text-slate-500">
            <Link to="/login" className="text-[#000080] font-semibold">Sign in</Link>
            {' · '}
            <Link to="/" className="text-slate-400">Home</Link>
          </p>
        </div>
      </div>
    </div>
  )
}