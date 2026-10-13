import { createContext, useContext, useMemo, useState, useEffect } from 'react'

const AuthContext = createContext(null)

const USERS = {
  admin: { password: 'admin123', role: 'admin', name: 'Admin Officer' },
  user: { password: 'user123', role: 'user', name: 'Field User' },
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  useEffect(() => {
    try {
      const raw = localStorage.getItem('la_auth')
      if (raw) setUser(JSON.parse(raw))
    } catch {
      localStorage.removeItem('la_auth')
    }
  }, [])

  const login = (username, password) => {
    const key = String(username || '').trim().toLowerCase()
    const account = USERS[key]
    if (!account || account.password !== password) {
      return { ok: false, error: 'Invalid username or password' }
    }
    const session = {
      username: key,
      role: account.role,
      name: account.name,
    }
    localStorage.setItem('la_auth', JSON.stringify(session))
    setUser(session)
    return { ok: true, user: session }
  }

  const logout = () => {
    localStorage.removeItem('la_auth')
    setUser(null)
  }

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: !!user,
      isAdmin: user?.role === 'admin',
      login,
      logout,
    }),
    [user]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
