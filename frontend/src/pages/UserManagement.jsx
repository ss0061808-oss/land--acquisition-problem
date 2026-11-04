import { useState } from 'react'
import { UserPlus, Ban, CheckCircle, Shield, Search, Bell, X } from 'lucide-react'

const USERS_KEY = 'la_users'
const BLOCKED_KEY = 'la_blocked_users'
const NOTICES_KEY = 'la_user_notices'

const DEMO = {
  admin: { password: 'admin123', role: 'admin', name: 'System Admin' },
  officer: { password: 'officer123', role: 'project_officer', name: 'Project Officer' },
  field: { password: 'field123', role: 'field_officer', name: 'Field Officer' },
}

const ROLE_LABEL = {
  admin: 'Administrator',
  project_officer: 'Project Officer',
  field_officer: 'Field Officer',
}

function readUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '{}')
  } catch {
    return {}
  }
}

function writeUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

function readBlocked() {
  try {
    return JSON.parse(localStorage.getItem(BLOCKED_KEY) || '[]')
  } catch {
    return []
  }
}

function writeBlocked(list) {
  localStorage.setItem(BLOCKED_KEY, JSON.stringify(list))
}

function readNotices() {
  try {
    return JSON.parse(localStorage.getItem(NOTICES_KEY) || '{}')
  } catch {
    return {}
  }
}

function writeNotices(obj) {
  localStorage.setItem(NOTICES_KEY, JSON.stringify(obj))
}

function sendNotice(username, message) {
  const all = readNotices()
  const list = all[username] || []
  list.unshift({
    id: Date.now(),
    message,
    type: 'block_warning',
    at: new Date().toISOString(),
    from: localStorage.getItem('username') || 'admin',
    read: false,
  })
  all[username] = list
  writeNotices(all)
}

function markNoticeConsumed(username) {
  const all = readNotices()
  const list = (all[username] || []).map((n) =>
    n.type === 'block_warning' ? { ...n, consumed: true } : n
  )
  all[username] = list
  writeNotices(all)
}

function buildRows() {
  const stored = readUsers()
  const blocked = new Set(readBlocked())
  const notices = readNotices()
  const rows = []

  Object.entries(DEMO).forEach(([username, u]) => {
    rows.push({
      username,
      name: u.name,
      role: u.role,
      source: 'system',
      blocked: blocked.has(username),
      noticed: (notices[username] || []).some((n) => n.type === 'block_warning' && !n.consumed),
    })
  })

  Object.entries(stored).forEach(([username, u]) => {
    if (DEMO[username]) return
    rows.push({
      username,
      name: u.name || username,
      role: u.role || 'field_officer',
      source: 'created',
      blocked: blocked.has(username) || u.status === 'blocked',
      noticed: (notices[username] || []).some((n) => n.type === 'block_warning' && !n.consumed),
    })
  })

  return rows.sort((a, b) => a.username.localeCompare(b.username))
}

export default function UserManagement() {
  const role = localStorage.getItem('role') || ''
  const currentUser = (localStorage.getItem('username') || '').toLowerCase()
  const adminOk = role === 'admin' || role === 'Administrator'

  const [q, setQ] = useState('')
  const [form, setForm] = useState({
    name: '',
    username: '',
    password: '',
    role: 'field_officer',
  })
  const [error, setError] = useState('')
  const [okMsg, setOkMsg] = useState('')
  const [version, setVersion] = useState(0)
  const [blockTarget, setBlockTarget] = useState(null)
  const [noticeText, setNoticeText] = useState('')

  const rows = buildRows().filter((u) => {
    if (!q.trim()) return true
    const s = q.toLowerCase()
    return (
      u.username.includes(s) ||
      (u.name || '').toLowerCase().includes(s) ||
      (u.role || '').includes(s)
    )
  })
  void version

  const defaultNotice = (u) =>
    `NOTICE: Your account (${u.username}, ${ROLE_LABEL[u.role] || u.role}) may be blocked/frozen by the Administrator for policy or inactivity reasons. Contact Admin within 24 hours if this is an error. — LA Predict Admin`

  const openBlockFlow = (u) => {
    if (!adminOk) return
    if (u.username === 'admin' || u.username === currentUser) {
      setError('Cannot block primary admin or yourself')
      return
    }
    setBlockTarget(u)
    setNoticeText(defaultNotice(u))
    setError('')
    setOkMsg('')
  }

  const handleSendNoticeOnly = () => {
    if (!blockTarget) return
    sendNotice(blockTarget.username, noticeText.trim() || defaultNotice(blockTarget))
    setOkMsg(`Notice sent to ${blockTarget.username}. They will see it on next login.`)
    setBlockTarget(null)
    setVersion((v) => v + 1)
  }

  const handleNoticeThenBlock = () => {
    if (!blockTarget) return
    const key = blockTarget.username
    sendNotice(key, noticeText.trim() || defaultNotice(blockTarget))
    const blocked = readBlocked()
    if (!blocked.includes(key)) writeBlocked([...blocked, key])
    const users = readUsers()
    if (users[key]) {
      users[key].status = 'blocked'
      writeUsers(users)
    }
    markNoticeConsumed(key)
    setOkMsg(`${key}: notice recorded + account blocked/frozen.`)
    setBlockTarget(null)
    setVersion((v) => v + 1)
  }

  const handleUnblock = (username) => {
    if (!adminOk) return
    writeBlocked(readBlocked().filter((x) => x !== username))
    const users = readUsers()
    if (users[username]) {
      users[username].status = 'active'
      writeUsers(users)
    }
    setOkMsg(`${username} unblocked`)
    setVersion((v) => v + 1)
  }

  const handleCreate = (e) => {
    e.preventDefault()
    if (!adminOk) {
      setError('Only Administrator can create users')
      return
    }
    setError('')
    setOkMsg('')
    const key = form.username.trim().toLowerCase()
    const name = form.name.trim()
    if (!name || !key || !form.password) {
      setError('Fill name, username and password')
      return
    }
    if (key.length < 3) {
      setError('Username min 3 characters')
      return
    }
    if (form.password.length < 6) {
      setError('Password min 6 characters')
      return
    }
    if (DEMO[key]) {
      setError('Username reserved')
      return
    }
    const users = readUsers()
    if (users[key]) {
      setError('Username already exists')
      return
    }
    users[key] = {
      password: form.password,
      role: form.role,
      name,
      status: 'active',
      createdAt: new Date().toISOString(),
      createdBy: currentUser || 'admin',
    }
    writeUsers(users)
    setOkMsg('Created: ' + key + ' / ' + form.password)
    setForm({ name: '', username: '', password: '', role: 'field_officer' })
    setVersion((v) => v + 1)
  }

  return (
    <div className="space-y-5">
      <div className="bg-[#000080] text-white rounded-lg px-4 py-3">
        <p className="text-xs text-blue-200">Admin panel</p>
        <h1 className="text-lg font-bold">Manage users</h1>
        <p className="text-xs text-blue-100 mt-1">
          User: {currentUser || '—'} | Role: {role || '—'} · Block only after notice
        </p>
      </div>

      {!adminOk && (
        <div className="bg-amber-50 border border-amber-200 text-amber-900 text-sm rounded-lg px-4 py-3">
          Only Administrator can create / notice / block users. Login as admin / admin123
        </div>
      )}

      {okMsg && (
        <div className="bg-emerald-50 border border-emerald-100 text-emerald-800 text-sm rounded-lg px-3 py-2">
          {okMsg}
        </div>
      )}
      {error && (
        <div className="bg-red-50 border border-red-100 text-red-700 text-sm rounded-lg px-3 py-2">
          {error}
        </div>
      )}

      <form onSubmit={handleCreate} className="bg-white border rounded-lg p-5 space-y-3">
        <div className="flex items-center gap-2">
          <UserPlus size={16} />
          <b className="text-sm">Create user ID</b>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <label className="text-xs">Full name</label>
            <input
              className="mt-1 w-full border rounded-lg px-3 py-2 text-sm"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              disabled={!adminOk}
            />
          </div>
          <div>
            <label className="text-xs">Username</label>
            <input
              className="mt-1 w-full border rounded-lg px-3 py-2 text-sm"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              required
              disabled={!adminOk}
            />
          </div>
          <div>
            <label className="text-xs">Password</label>
            <input
              type="text"
              className="mt-1 w-full border rounded-lg px-3 py-2 text-sm"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
              minLength={6}
              disabled={!adminOk}
            />
          </div>
          <div>
            <label className="text-xs">Role</label>
            <select
              className="mt-1 w-full border rounded-lg px-3 py-2 text-sm"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              disabled={!adminOk}
            >
              <option value="field_officer">Field Officer</option>
              <option value="project_officer">Project Officer</option>
              <option value="admin">Administrator</option>
            </select>
          </div>
        </div>
        <button
          type="submit"
          disabled={!adminOk}
          className="bg-[#000080] text-white text-sm font-semibold px-4 py-2 rounded-lg disabled:bg-slate-400"
        >
          Create & save
        </button>
      </form>

      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search..."
        className="w-full max-w-md border rounded-lg px-3 py-2 text-sm"
      />

      <div className="bg-white border rounded-lg overflow-hidden">
        <div className="px-4 py-3 border-b bg-slate-50 flex items-center gap-2">
          <Shield size={16} />
          <b className="text-sm">{rows.length} accounts</b>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[700px]">
            <thead>
              <tr className="text-left text-xs text-slate-500 border-b">
                <th className="px-4 py-2">Username</th>
                <th className="px-4 py-2">Name</th>
                <th className="px-4 py-2">Role</th>
                <th className="px-4 py-2">Notice</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((u) => (
                <tr key={u.username} className="border-b">
                  <td className="px-4 py-3 font-mono text-xs">{u.username}</td>
                  <td className="px-4 py-3">{u.name}</td>
                  <td className="px-4 py-3">{ROLE_LABEL[u.role] || u.role}</td>
                  <td className="px-4 py-3">
                    {u.noticed ? (
                      <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded">
                        Notice sent
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {u.blocked ? (
                      <span className="text-red-600 text-xs font-semibold">Blocked</span>
                    ) : (
                      <span className="text-emerald-600 text-xs font-semibold">Active</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {!adminOk || u.username === 'admin' || u.username === currentUser ? (
                      '—'
                    ) : u.blocked ? (
                      <button
                        type="button"
                        onClick={() => handleUnblock(u.username)}
                        className="text-xs font-semibold border border-emerald-200 text-emerald-700 bg-emerald-50 px-2 py-1 rounded"
                      >
                        Unblock
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openBlockFlow(u)}
                        className="inline-flex items-center gap-1 text-xs font-semibold border border-red-200 text-red-700 bg-red-50 px-2 py-1 rounded"
                      >
                        <Bell size={12} /> Notice / Block
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {blockTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
          <div className="bg-white rounded-xl border shadow-xl w-full max-w-lg p-5 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="text-sm font-bold text-slate-900">Send notice before block</h2>
                <p className="text-xs text-slate-500 mt-1">
                  User: <b>{blockTarget.username}</b> ({ROLE_LABEL[blockTarget.role] || blockTarget.role})
                </p>
              </div>
              <button type="button" onClick={() => setBlockTarget(null)} className="text-slate-400">
                <X size={18} />
              </button>
            </div>

            <p className="text-xs text-slate-600">
              Block se pehle notice bhejo. Notice unke next login par dikhega.
            </p>

            <div>
              <label className="text-xs font-semibold text-slate-600">Notice message</label>
              <textarea
                className="mt-1 w-full border rounded-lg px-3 py-2 text-sm min-h-[100px]"
                value={noticeText}
                onChange={(e) => setNoticeText(e.target.value)}
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <button
                type="button"
                onClick={handleSendNoticeOnly}
                className="flex-1 border border-amber-300 bg-amber-50 text-amber-900 text-sm font-semibold py-2.5 rounded-lg"
              >
                Send notice only (no block yet)
              </button>
              <button
                type="button"
                onClick={handleNoticeThenBlock}
                className="flex-1 bg-red-600 text-white text-sm font-semibold py-2.5 rounded-lg"
              >
                Send notice + Block now
              </button>
            </div>
            <button
              type="button"
              onClick={() => setBlockTarget(null)}
              className="w-full text-xs text-slate-500 py-1"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  )
}