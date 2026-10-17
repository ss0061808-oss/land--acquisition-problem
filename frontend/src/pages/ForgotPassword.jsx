import { useState } from 'react'
import { Link } from 'react-router-dom'
import { KeyRound } from 'lucide-react'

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

const BUILTIN = ['admin', 'officer', 'field', 'user']

export default function ForgotPassword() {
  const [step, setStep] = useState(1)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [foundRole, setFoundRole] = useState('')

  const checkUser = (e) => {
    e.preventDefault()
    setError('')
    const key = username.trim().toLowerCase()
    if (BUILTIN.includes(key)) {
      setError('Demo accounts cannot be reset. Use demo password.')
      return
    }
    const users = getUsers()
    if (!users[key]) {
      setError('No account found')
      return
    }
    setFoundRole(users[key].role || '')
    setStep(2)
  }

  const resetPassword = (e) => {
    e.preventDefault()
    setError('')
    if (password.length < 6) {
      setError('Min 6 characters')
      return
    }
    if (password !== confirm) {
      setError('Passwords do not match')
      return
    }
    const key = username.trim().toLowerCase()
    const users = getUsers()
    users[key] = { ...users[key], password }
    saveUsers(users)
    setStep(3)
  }

  const loginPath =
    foundRole === 'admin'
      ? '/login/admin'
      : foundRole === 'field_officer'
        ? '/login/field'
        : '/login/officer'

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl border p-6 sm:p-8 shadow-sm">
        <div className="text-center mb-6">
          <div className="inline-flex w-12 h-12 rounded-xl bg-slate-800 items-center justify-center mb-3">
            <KeyRound className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-lg font-bold text-slate-800">Forgot password</h1>
        </div>
        {step === 1 && (
          <form onSubmit={checkUser} className="space-y-4">
            <input
              className="w-full border rounded-lg px-3 py-2.5 text-sm"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            {error && <div className="text-sm text-red-600 bg-red-50 p-2 rounded-lg">{error}</div>}
            <button type="submit" className="w-full bg-slate-800 text-white font-semibold py-2.5 rounded-lg">
              Continue
            </button>
          </form>
        )}
        {step === 2 && (
          <form onSubmit={resetPassword} className="space-y-4">
            <input
              type="password"
              className="w-full border rounded-lg px-3 py-2.5 text-sm"
              placeholder="New password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <input
              type="password"
              className="w-full border rounded-lg px-3 py-2.5 text-sm"
              placeholder="Confirm"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              required
            />
            {error && <div className="text-sm text-red-600 bg-red-50 p-2 rounded-lg">{error}</div>}
            <button type="submit" className="w-full bg-slate-800 text-white font-semibold py-2.5 rounded-lg">
              Reset password
            </button>
          </form>
        )}
        {step === 3 && (
          <div className="text-center space-y-3">
            <p className="text-sm text-emerald-700 bg-emerald-50 p-3 rounded-lg">Password updated</p>
            <Link to={loginPath} className="inline-block w-full bg-indigo-600 text-white font-semibold py-2.5 rounded-lg">
              Go to login
            </Link>
          </div>
        )}
        <p className="text-center mt-5 text-xs">
          <Link to="/" className="text-slate-400 hover:underline">← Home</Link>
        </p>
      </div>
    </div>
  )
}