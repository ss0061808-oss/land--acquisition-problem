import { useState, useRef, useEffect } from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import Sidebar from './Sidebar'
import {
  Bell,
  RefreshCw,
  AlertTriangle,
  Info,
  CheckCircle,
  X,
  LogOut,
  User,
  HelpCircle,
  Menu,
} from 'lucide-react'

const DEMO_ALERTS = [
  {
    id: 1,
    type: 'high',
    title: 'High risk project',
    message: 'LA-UP-2024-0100 — Award stage delay risk above 75%.',
    time: '2 min ago',
  },
  {
    id: 2,
    type: 'medium',
    title: 'Pending approvals',
    message: '3 projects pending approvals over 90 days.',
    time: '15 min ago',
  },
  {
    id: 3,
    type: 'info',
    title: 'Compensation update',
    message: 'District Guna — disbursement below 50%.',
    time: '1 hr ago',
  },
  {
    id: 4,
    type: 'ok',
    title: 'System status',
    message: 'AI monitoring online.',
    time: 'Today',
  },
]

function alertIcon(type) {
  if (type === 'high') return <AlertTriangle size={16} className="text-red-500 shrink-0" />
  if (type === 'medium') return <AlertTriangle size={16} className="text-amber-500 shrink-0" />
  if (type === 'ok') return <CheckCircle size={16} className="text-emerald-500 shrink-0" />
  return <Info size={16} className="text-blue-500 shrink-0" />
}

export default function Layout() {
  const navigate = useNavigate()
  const name = localStorage.getItem('userName') || 'User'
  const username = localStorage.getItem('username') || '—'
  const role = localStorage.getItem('role') || 'user'
  const initial = name.charAt(0).toUpperCase()
  const isAdmin = role === 'admin'
  const roleLabel =
    role === 'admin'
      ? 'Admin'
      : role === 'project_officer'
        ? 'Officer'
        : role === 'field_officer'
          ? 'Field'
          : 'User'

  const [mobileOpen, setMobileOpen] = useState(false)
  const [profilePhoto, setProfilePhoto] = useState(
    () => localStorage.getItem('la_profile_photo') || ''
  )
  useEffect(() => {
    const sync = () => setProfilePhoto(localStorage.getItem('la_profile_photo') || '')
    window.addEventListener('la-photo-updated', sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener('la-photo-updated', sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  const [notifOpen, setNotifOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [alerts, setAlerts] = useState(DEMO_ALERTS)
  const notifRef = useRef(null)
  const profileRef = useRef(null)

  useEffect(() => {
    const onClick = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false)
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const clearOne = (id) => setAlerts((list) => list.filter((a) => a.id !== id))
  const clearAll = () => setAlerts([])

  const logout = () => {
    ;['isLoggedIn', 'role', 'userName', 'username', 'access_token'].forEach((k) =>
      localStorage.removeItem(k)
    )
    navigate('/', { replace: true })
  }

  return (
    <div className="min-h-screen bg-slate-100">
      {mobileOpen && (
        <button
          type="button"
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          aria-label="Close menu"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <Sidebar mobileOpen={mobileOpen} onNavigate={() => setMobileOpen(false)} />

      <div className="md:ml-64">
        <div className="h-1 flex sticky top-0 z-30">
          <div className="flex-1 bg-[#FF9933]" />
          <div className="flex-1 bg-white" />
          <div className="flex-1 bg-[#138808]" />
        </div>

        <header className="sticky top-1 z-30 bg-white border-b border-slate-200 px-3 sm:px-6 py-2.5 flex items-center justify-between shadow-sm gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              className="md:hidden p-2 rounded-lg hover:bg-slate-100 text-slate-700"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
            <div className="min-w-0">
              <div className="text-[10px] sm:text-xs font-bold tracking-wide uppercase text-[#000080] truncate">
                भूमि अधिग्रहण · LA Delay Predictor
              </div>
              <div className="text-[10px] text-slate-600 hidden sm:block">
                RFCTLARR Act, 2013 · SIH26017
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <span
              className={`text-[10px] sm:text-[11px] font-semibold px-2 py-1 rounded border ${
                isAdmin
                  ? 'bg-slate-900 text-amber-400 border-slate-700'
                  : 'bg-slate-100 text-slate-700 border-slate-200'
              }`}
            >
              {roleLabel}
            </span>

            <div className="relative" ref={notifRef}>
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((v) => !v)
                  setProfileOpen(false)
                }}
                className="relative p-2 rounded-lg hover:bg-slate-100 text-slate-500"
              >
                <Bell size={18} />
                {alerts.length > 0 && (
                  <span className="absolute top-0.5 right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">
                    {alerts.length}
                  </span>
                )}
              </button>
              {notifOpen && (
                <div className="absolute right-0 mt-2 w-[min(20rem,calc(100vw-2rem))] bg-white rounded-xl border border-slate-200 shadow-xl z-50 overflow-hidden">
                  <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-800">Notifications</span>
                    {alerts.length > 0 && (
                      <button
                        type="button"
                        onClick={clearAll}
                        className="text-[11px] text-[#000080] font-medium"
                      >
                        Clear all
                      </button>
                    )}
                  </div>
                  <div className="max-h-72 overflow-y-auto">
                    {alerts.length === 0 ? (
                      <p className="p-4 text-sm text-slate-400 text-center">No notifications</p>
                    ) : (
                      alerts.map((alert) => (
                        <div
                          key={alert.id}
                          className="px-4 py-3 border-b border-slate-50 flex gap-2"
                        >
                          {alertIcon(alert.type)}
                          <button
                            type="button"
                            className="flex-1 min-w-0 text-left"
                            onClick={() => {
                              setNotifOpen(false)
                              navigate(alert.type === 'ok' ? '/dashboard' : '/projects')
                            }}
                          >
                            <p className="text-xs font-semibold text-slate-800">{alert.title}</p>
                            <p className="text-[11px] text-slate-500 mt-0.5">{alert.message}</p>
                            <p className="text-[10px] text-[#000080] font-semibold mt-1">Open →</p>
                          </button>
                          <button
                            type="button"
                            onClick={() => clearOne(alert.id)}
                            aria-label="Dismiss"
                          >
                            <X size={14} className="text-slate-300" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="hidden sm:flex p-2 rounded-lg hover:bg-slate-100 text-slate-500"
              title="Refresh"
            >
              <RefreshCw size={16} />
            </button>

            <div className="relative" ref={profileRef}>
              <button
                type="button"
                onClick={() => {
                  setProfileOpen((v) => !v)
                  setNotifOpen(false)
                }}
                className="w-8 h-8 rounded-full bg-slate-900 text-amber-400 border border-amber-500/50 flex items-center justify-center text-xs font-semibold overflow-hidden"
              >
                {profilePhoto ? (
                  <img src={profilePhoto} alt="" className="w-full h-full object-cover" />
                ) : (
                  initial
                )}
              </button>
              {profileOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl border border-slate-200 shadow-xl z-50 overflow-hidden">
                  <div className="px-4 py-3 border-b border-slate-100">
                    <p className="text-sm font-semibold text-slate-800 truncate">{name}</p>
                    <p className="text-xs text-slate-400">@{username}</p>
                    <p className="text-[11px] font-medium mt-1">{roleLabel}</p>
                  </div>
                  <Link
                    to="/profile"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50"
                  >
                    <User size={16} /> My Profile
                  </Link>
                  <Link
                    to="/help"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50"
                  >
                    <HelpCircle size={16} /> Help
                  </Link>
                  <button
                    type="button"
                    onClick={logout}
                    className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 border-t"
                  >
                    <LogOut size={16} /> Sign out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="p-3 sm:p-6 bg-slate-100 min-h-[calc(100vh-4rem)]">
          <Outlet />
        </main>
      </div>
    </div>
  )
}