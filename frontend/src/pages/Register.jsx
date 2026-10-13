import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Activity } from 'lucide-react'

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

export default function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    username: '',
    password: '',
    confirm: '',
    role: 'user',
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  if (localStorage.getItem('isLoggedIn') === 'true') {
    return <Navigate to="/dashboard" replace />
  }

  const update = (key, value) => setForm((f) => ({ ...f, [key]: value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    const username = form.username.trim().toLowerCase()
    const name = form.name.trim()

    if (!name || !username || !form.password) {
      setError('Please fill all required fields')
      return
    }
    if (username.length < 3) {
      setError('Username must be at least 3 characters')
      return
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }
    if (form.password !== form.confirm) {
      setError('Passwords do not match')
      return
    }

    // Built-in demo accounts cannot be overwritten
    if (username === 'admin' || username === 'user') {
      setError('This username is reserved. Choose another.')
      return
    }

    const users = getUsers()
    if (users[username]) {
      setError('Username already exists. Please login or choose another.')
      return
    }

    users[username] = {
      password: form.password,
      role: form.role === 'admin' ? 'admin' : 'user',
      name,
    }
    saveUsers(users)

    setSuccess(true)
    setTimeout(() => navigate('/login', { replace: true }), 1200)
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
          <p className="text-sm text-slate-500 mt-1">Create your account</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-lg font-semibold text-slate-800 mb-1">Create account</h2>
          <p className="text-xs text-slate-500 mb-6">Register as User or Admin (demo)</p>

          {success ? (
            <div className="text-sm text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-lg px-3 py-3 text-center">
              Account created successfully. Redirecting to login…
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-medium text-slate-500">Full name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => update('name', e.target.value)}
                  placeholder="Your name"
                  className="mt-1 w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-medium text-slate-500">Username</label>
                <input
                  type="text"
                  value={form.username}
                  onChange={(e) => update('username', e.target.value)}
                  placeholder="Choose a username"
                  className="mt-1 w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-medium text-slate-500">Role</label>
                <select
                  value={form.role}
                  onChange={(e) => update('role', e.target.value)}
                  className="mt-1 w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm bg-white outline-none focus:ring-2 focus:ring-indigo-500/30"
                >
                  <option value="user">User (Field / Officer)</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-medium text-slate-500">Password</label>
                <input
                  type="password"
                  value={form.password}
                  onChange={(e) => update('password', e.target.value)}
                  placeholder="Min 6 characters"
                  className="mt-1 w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-medium text-slate-500">Confirm password</label>
                <input
                  type="password"
                  value={form.confirm}
                  onChange={(e) => update('confirm', e.target.value)}
                  placeholder="Re-enter password"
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
                Create account
              </button>
            </form>
          )}

          <p className="text-center mt-5 text-sm text-slate-500">
            Already have an account?{' '}
            <Link to="/login" className="text-indigo-600 font-semibold hover:underline">
              Sign in
            </Link>
          </p>
          <p className="text-center mt-2">
            <Link to="/" className="text-xs text-slate-400 hover:underline">
              ← Back to website
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
