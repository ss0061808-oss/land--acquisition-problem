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
  const [name, setName] = useState('')
  const [username, setUsername] = useState('')
  const [role, setRole] = useState('user')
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
      setError('Please fill all fields')
      return
    }
    if (u.length < 3) {
      setError('Username must be at least 3 characters')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }
    if (password !== confirm) {
      setError('Passwords do not match')
      return
    }
    if (u === 'admin' || u === 'user') {
      setError('This username is reserved')
      return
    }

    const users = getUsers()
    if (users[u]) {
      setError('Username already exists')
      return
    }

    users[u] = {
  password,
  role: role === 'admin' ? 'admin' : 'user',
  name: n,
}
saveUsers(users)

// Auto login after register
localStorage.setItem('isLoggedIn', 'true')
localStorage.setItem('role', role === 'admin' ? 'admin' : 'user')
localStorage.setItem('userName', n)
localStorage.setItem('username', u)

setSuccess(true)
setTimeout(() => navigate('/dashboard', { replace: true }), 800)
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div style={{ width: '100%', maxWidth: 420, background: '#fff', borderRadius: 16, padding: 32, border: '1px solid #e2e8f0' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <Link to="/">
            <div style={{ width: 56, height: 56, borderRadius: 16, background: '#4f46e5', margin: '0 auto 12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Activity color="#fff" size={28} />
            </div>
          </Link>
          <h1 style={{ margin: 0, fontSize: 22, color: '#1e293b' }}>LA Predict</h1>
          <p style={{ margin: '6px 0 0', fontSize: 13, color: '#64748b' }}>Create account</p>
        </div>

        {success ? (
          <div style={{ background: '#ecfdf5', color: '#047857', padding: 12, borderRadius: 8, textAlign: 'center', fontSize: 14 }}>
            Account created. Going to login…
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <label style={{ fontSize: 12, color: '#64748b' }}>Full name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{ width: '100%', padding: 10, margin: '4px 0 12px', border: '1px solid #e2e8f0', borderRadius: 8, boxSizing: 'border-box' }}
              required
            />

            <label style={{ fontSize: 12, color: '#64748b' }}>Username</label>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={{ width: '100%', padding: 10, margin: '4px 0 12px', border: '1px solid #e2e8f0', borderRadius: 8, boxSizing: 'border-box' }}
              required
            />

            <label style={{ fontSize: 12, color: '#64748b' }}>Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={{ width: '100%', padding: 10, margin: '4px 0 12px', border: '1px solid #e2e8f0', borderRadius: 8, boxSizing: 'border-box' }}
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>

            <label style={{ fontSize: 12, color: '#64748b' }}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ width: '100%', padding: 10, margin: '4px 0 12px', border: '1px solid #e2e8f0', borderRadius: 8, boxSizing: 'border-box' }}
              required
            />

            <label style={{ fontSize: 12, color: '#64748b' }}>Confirm password</label>
            <input
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              style={{ width: '100%', padding: 10, margin: '4px 0 12px', border: '1px solid #e2e8f0', borderRadius: 8, boxSizing: 'border-box' }}
              required
            />

            {error && (
              <div style={{ background: '#fef2f2', color: '#dc2626', padding: 10, borderRadius: 8, fontSize: 13, marginBottom: 12 }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              style={{ width: '100%', padding: 12, background: '#4f46e5', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 600, cursor: 'pointer' }}
            >
              Create account
            </button>
          </form>
        )}

        <p style={{ textAlign: 'center', marginTop: 20, fontSize: 14, color: '#64748b' }}>
          Already have account?{' '}
          <Link to="/login" style={{ color: '#4f46e5', fontWeight: 600 }}>
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}