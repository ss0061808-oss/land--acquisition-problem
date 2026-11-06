import { useRef, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Shield, Camera, Trash2, Save, KeyRound, Bell } from 'lucide-react'

const ROLE_LABEL = {
  admin: 'Administrator',
  project_officer: 'Project Officer',
  field_officer: 'Field Officer',
}

const ROLE_DESC = {
  admin: 'Full system access including users, data management, ML model, and project deletion.',
  project_officer: 'Can create and edit projects, run AI prediction, and view GIS / reports.',
  field_officer: 'Can view projects and submit stage / progress updates in the field.',
}

const PHOTO_KEY = 'la_profile_photo'

export default function Profile() {
  const fileRef = useRef(null)
  const role = localStorage.getItem('role') || 'field_officer'
  const username = localStorage.getItem('username') || '—'

  const [name, setName] = useState(localStorage.getItem('userName') || 'Officer')
  const [photo, setPhoto] = useState(() => localStorage.getItem(PHOTO_KEY) || '')
  const [msg, setMsg] = useState('')
  const [err, setErr] = useState('')

  useEffect(() => {
    const onStorage = () => setPhoto(localStorage.getItem(PHOTO_KEY) || '')
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const onPickPhoto = (e) => {
    setErr('')
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setErr('Please choose an image file (JPG / PNG)')
      return
    }
    if (file.size > 1.5 * 1024 * 1024) {
      setErr('Image too large. Max 1.5 MB')
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      const dataUrl = String(reader.result || '')
      setPhoto(dataUrl)
      localStorage.setItem(PHOTO_KEY, dataUrl)
      setMsg('Photo updated')
      window.dispatchEvent(new Event('la-photo-updated'))
    }
    reader.readAsDataURL(file)
  }

  const removePhoto = () => {
    setPhoto('')
    localStorage.removeItem(PHOTO_KEY)
    setMsg('Photo removed')
    window.dispatchEvent(new Event('la-photo-updated'))
    if (fileRef.current) fileRef.current.value = ''
  }

  const saveName = (e) => {
    e.preventDefault()
    const n = name.trim()
    if (!n) {
      setErr('Name cannot be empty')
      return
    }
    localStorage.setItem('userName', n)
    setMsg('Display name saved')
    setErr('')
    window.dispatchEvent(new Event('la-photo-updated'))
  }

  const initial = (name || 'U').charAt(0).toUpperCase()

  let notices = []
  try {
    const all = JSON.parse(localStorage.getItem('la_user_notices') || '{}')
    notices = all[username] || []
  } catch (_) {}

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Account</p>
        <h1 className="text-xl font-bold text-slate-900 mt-1">My Profile</h1>
        <p className="text-sm text-slate-500 mt-1">Photo, name and role</p>
      </div>

      {msg && <div className="text-sm text-emerald-800 bg-emerald-50 border border-emerald-100 rounded-lg px-3 py-2">{msg}</div>}
      {err && <div className="text-sm text-red-700 bg-red-50 border border-red-100 rounded-lg px-3 py-2">{err}</div>}

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="bg-slate-900 px-6 py-5 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="relative shrink-0">
            {photo ? (
              <img src={photo} alt="Profile" className="w-20 h-20 rounded-full object-cover border-2 border-amber-500" />
            ) : (
              <div className="w-20 h-20 rounded-full bg-amber-500 flex items-center justify-center text-2xl font-bold text-slate-900">
                {initial}
              </div>
            )}
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-[#000080] text-white flex items-center justify-center border-2 border-white"
            >
              <Camera size={14} />
            </button>
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onPickPhoto} />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white">{name}</h2>
            <p className="text-sm text-slate-300 flex items-center gap-1.5 mt-0.5">
              <Shield size={14} /> {ROLE_LABEL[role] || role}
            </p>
            <p className="text-xs text-slate-400 mt-1">@{username}</p>
          </div>
        </div>

        <div className="p-6 space-y-5">
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => fileRef.current?.click()} className="inline-flex items-center gap-2 text-sm font-semibold bg-[#000080] text-white px-3 py-2 rounded-lg">
              <Camera size={16} /> Upload photo
            </button>
            {photo && (
              <button type="button" onClick={removePhoto} className="inline-flex items-center gap-2 text-sm font-semibold border border-red-200 text-red-700 bg-red-50 px-3 py-2 rounded-lg">
                <Trash2 size={16} /> Remove photo
              </button>
            )}
          </div>

          <form onSubmit={saveName} className="space-y-3 border-t pt-4">
            <label className="text-xs font-semibold text-slate-600">Display name</label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input className="flex-1 border rounded-lg px-3 py-2 text-sm" value={name} onChange={(e) => setName(e.target.value)} />
              <button type="submit" className="inline-flex items-center gap-2 bg-slate-900 text-white text-sm font-semibold px-4 py-2 rounded-lg">
                <Save size={16} /> Save name
              </button>
            </div>
          </form>

          <div className="grid sm:grid-cols-2 gap-3">
            <div className="p-3 rounded-lg bg-slate-50 border">
              <p className="text-[11px] uppercase text-slate-400 font-semibold">Username</p>
              <p className="text-sm font-medium mt-1">{username}</p>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 border">
              <p className="text-[11px] uppercase text-slate-400 font-semibold">Role</p>
              <p className="text-sm font-medium mt-1">{ROLE_LABEL[role] || role}</p>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-blue-50 border border-blue-100 text-xs text-slate-700">
            <p className="font-semibold text-slate-800 mb-1">Permissions</p>
            {ROLE_DESC[role]}
          </div>

          <div className="flex flex-wrap gap-2">
            <Link to="/help" className="text-sm font-semibold border px-3 py-2 rounded-lg">Help centre</Link>
            <Link to="/forgot-password" className="inline-flex items-center gap-2 text-sm font-semibold border px-3 py-2 rounded-lg">
              <KeyRound size={16} /> Password help
            </Link>
            <Link to="/dashboard" className="text-sm font-semibold bg-slate-100 px-3 py-2 rounded-lg">Dashboard</Link>
          </div>
        </div>
      </div>

      <div className="bg-white border rounded-xl p-5">
        <div className="flex items-center gap-2 mb-3">
          <Bell size={16} />
          <h2 className="text-sm font-bold">Notices from Admin</h2>
        </div>
        {notices.length === 0 ? (
          <p className="text-sm text-slate-500">No notices.</p>
        ) : (
          <ul className="space-y-2">
            {notices.slice(0, 5).map((n) => (
              <li key={n.id} className="text-xs border border-amber-100 bg-amber-50 rounded-lg px-3 py-2">
                <p className="font-semibold">From: {n.from || 'admin'}</p>
                <p className="mt-1 whitespace-pre-wrap">{n.message}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}