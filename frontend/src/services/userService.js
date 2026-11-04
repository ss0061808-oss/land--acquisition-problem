const USERS_KEY = 'la_users'
const BLOCKED_KEY = 'la_blocked_users'

export const DEMO_USERS = {
  admin: { password: 'admin123', role: 'admin', name: 'System Admin', status: 'active' },
  officer: { password: 'officer123', role: 'project_officer', name: 'Project Officer', status: 'active' },
  field: { password: 'field123', role: 'field_officer', name: 'Field Officer', status: 'active' },
}

export function getStoredUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '{}')
  } catch {
    return {}
  }
}

export function saveStoredUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function getBlockedSet() {
  try {
    return new Set(JSON.parse(localStorage.getItem(BLOCKED_KEY) || '[]'))
  } catch {
    return new Set()
  }
}

export function saveBlockedSet(set) {
  localStorage.setItem(BLOCKED_KEY, JSON.stringify([...set]))
}

export function isUserBlocked(username) {
  const key = String(username || '').toLowerCase()
  return getBlockedSet().has(key)
}

export function setUserBlocked(username, blocked) {
  const key = String(username || '').toLowerCase()
  const set = getBlockedSet()
  if (blocked) set.add(key)
  else set.delete(key)
  saveBlockedSet(set)
}

export function listAllUsers() {
  const stored = getStoredUsers()
  const blocked = getBlockedSet()
  const rows = []

  Object.entries(DEMO_USERS).forEach(([username, u]) => {
    rows.push({
      username,
      name: u.name,
      role: u.role,
      source: 'system',
      blocked: blocked.has(username),
      status: blocked.has(username) ? 'blocked' : 'active',
    })
  })

  Object.entries(stored).forEach(([username, u]) => {
    if (DEMO_USERS[username]) return
    rows.push({
      username,
      name: u.name || username,
      role: u.role || 'field_officer',
      source: 'created',
      blocked: blocked.has(username) || u.status === 'blocked',
      status: blocked.has(username) || u.status === 'blocked' ? 'blocked' : 'active',
      createdAt: u.createdAt,
      createdBy: u.createdBy || 'admin',
    })
  })

  return rows.sort((a, b) => a.username.localeCompare(b.username))
}

export function adminCreateUser({ username, password, name, role }) {
  const key = String(username || '').trim().toLowerCase()
  if (!key || key.length < 3) return { ok: false, error: 'Username min 3 characters' }
  if (!password || password.length < 6) return { ok: false, error: 'Password min 6 characters' }
  if (!name?.trim()) return { ok: false, error: 'Name required' }
  if (!['project_officer', 'field_officer', 'admin'].includes(role)) {
    return { ok: false, error: 'Invalid role' }
  }
  if (DEMO_USERS[key]) return { ok: false, error: 'Username reserved (system demo account)' }

  const users = getStoredUsers()
  if (users[key]) return { ok: false, error: 'Username already exists' }

  users[key] = {
    password,
    role,
    name: name.trim(),
    status: 'active',
    createdAt: new Date().toISOString(),
    createdBy: localStorage.getItem('username') || 'admin',
  }
  saveStoredUsers(users)
  return { ok: true }
}

export function findAccount(username) {
  const key = String(username || '').trim().toLowerCase()
  if (DEMO_USERS[key]) return { ...DEMO_USERS[key], username: key }
  const users = getStoredUsers()
  if (users[key]) return { ...users[key], username: key }
  return null
}