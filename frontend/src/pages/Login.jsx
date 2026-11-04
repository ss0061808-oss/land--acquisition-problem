import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Activity, Shield, FolderKanban, ClipboardList } from 'lucide-react'
import { findAccount, isUserBlocked } from '../services/userService'

const ROLE_OPTIONS = [
  { value: 'admin', label: 'Administrator', hint: 'Full system access · manage users', icon: Shield },
  { value: 'project_officer', label: 'Project Officer', hint: 'Projects & AI prediction', icon: FolderKanban },
  { value: 'field_officer', label: 'Field Officer', hint: 'Progress updates (ID from Admin)', icon: ClipboardList },
]

function BootScreen() {
  return (
    <div className="fixed inset-0 z-[100] bg-[#000080] flex flex-col items-center justify-center text-white">
      <div className="w-12 h-12 border-4 border-white/30 border-t-[#FF9933] rounded-full animate-spin" />
      <p className="mt-5 text-sm font-medium tracking-wide">Signing you in…</p>
      <p className="mt-1 text-[11px] text-blue-200">Loading dashboard</p>
    </div>
  )
}

export default function Login() {
  const navigate = useNavigate()
  const [role, setRole] = useState('admin')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [booting, setBooting] = useState(false)

  if (localStorage.getItem('isLoggedIn') === 'true' && !booting) {
    return <Navigate to="/dashboard" replace />
  }
  if (booting) return <BootScreen />

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    const key = username.trim().toLowerCase()

    if (!key || !password) {
      setError('Enter username and password')
      return
    }

    // Admin ne freeze kiya ho to login mat do
    if (isUserBlocked(key)) {
      setError('This account is blocked / frozen by Administrator. Contact admin.')
      return
    }

    const account = findAccount(key)
    if (!account || account.password !== password) {
      setError('Invalid username or password')
      return
    }

    if (account.role !== role) {
      setError('Wrong role selected for this account')
      return
    }

    if (account.status === 'blocked') {
      setError('This account is blocked / frozen by Administrator.')
      return
    }

    localStorage.setItem('isLoggedIn', 'true')
    localStorage.setItem('role', account.role)
    localStorage.setItem('userName', account.name)
    localStorage.setItem('username', key)

    setBooting(true)
    setTimeout(() => navigate('/dashboard', { replace: true }), 1400)
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <div className="bg-[#000080] text-white text-[11px] px-3 py-1.5 text-center">
        भारत सरकार · Secure Login · Authorised users only
      </div>
      <div className="h-1.5 flex">
        <div className="flex-1 bg-[#FF9933]" />
        <div className="flex-1 bg-white" />
        <div className="flex-1 bg-[#138808]" />
      </div>

      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-6">
            <div className="inline-flex w-14 h-14 rounded-full bg-[#000080] border-2 border-[#FF9933] items-center justify-center mb-3">
              <Activity className="w-7 h-7 text-amber-400" />
            </div>
            <h1 className="text-xl font-bold text-[#000080]">Sign in</h1>
            <p className="text-sm text-slate-500 mt-1">
              Field Officer ID is issued by Administrator only
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-5 sm:p-6">
            <p className="text-xs font-bold text-slate-500 uppercase mb-2">Select role</p>
            <div className="grid grid-cols-1 gap-2 mb-5">
              {ROLE_OPTIONS.map((r) => {
                const Icon = r.icon
                const active = role === r.value
                return (
                  <button
                    key={r.value}
                    type="button"
                    onClick={() => setRole(r.value)}
                    className={`flex items-center gap-3 text-left px-3 py-2.5 rounded-lg border ${
                      active ? 'border-[#000080] bg-blue-50' : 'border-slate-200'
                    }`}
                  >
                    <Icon size={18} className={active ? 'text-[#000080]' : 'text-slate-400'} />
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{r.label}</p>
                      <p className="text-[11px] text-slate-500">{r.hint}</p>
                    </div>
                  </button>
                )
              })}
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-600">Username</label>
                <input
                  className="mt-1 w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin / officer / field"
                  required
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600">Password</label>
                <input
                  type="password"
                  className="mt-1 w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              {error && (
                <div className="text-sm text-red-700 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                  {error}
                </div>
              )}
              <button
                type="submit"
                className="w-full bg-[#000080] text-white font-semibold py-2.5 rounded-lg text-sm"
              >
                Sign in
              </button>
            </form>

            <div className="mt-5 text-[11px] text-slate-600 bg-slate-50 rounded-lg p-3 border border-slate-100 space-y-1">
              <p className="font-bold text-slate-700">Demo</p>
              <p>Administrator → admin / admin123</p>
              <p>Project Officer → officer / officer123</p>
              <p>Field Officer → field / field123 (or ID from Admin)</p>
            </div>

            <p className="text-center mt-4 text-xs text-slate-500">
              Field officers: contact Administrator for ID.
              <br />
              <Link to="/register" className="text-[#000080] font-semibold">
                Limited public register
              </Link>
              {' · '}
              <Link to="/" className="text-slate-400">
                Home
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}