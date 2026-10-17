import { useState, useRef, useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import { Bell, RefreshCw, AlertTriangle, Info, CheckCircle, X } from 'lucide-react'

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
    message: '3 projects have pending administrative approvals over 90 days.',
    time: '15 min ago',
  },
  {
    id: 3,
    type: 'info',
    title: 'Compensation update',
    message: 'District Guna — compensation disbursement below 50% for 2 corridors.',
    time: '1 hr ago',
  },
  {
    id: 4,
    type: 'ok',
    title: 'System status',
    message: 'AI monitoring online. Last model check completed successfully.',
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
  const name = localStorage.getItem('userName') || 'User'
  const role = localStorage.getItem('role') || 'user'
  const initial = name.charAt(0).toUpperCase()
  const isAdmin = role === 'admin'

  const [open, setOpen] = useState(false)
  const [alerts, setAlerts] = useState(DEMO_ALERTS)
  const panelRef = useRef(null)

  useEffect(() => {
    const onClick = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  const clearOne = (id) => setAlerts((list) => list.filter((a) => a.id !== id))
  const clearAll = () => setAlerts([])

  return (
    <div className="min-h-screen bg-slate-100">
      <Sidebar />
      <div className="ml-64">
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur border-b border-slate-200 px-6 py-3 flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500 font-medium tracking-wide uppercase">
              Government Land Acquisition Intelligence
            </div>
            <div className="text-[11px] text-slate-400">
              Early warning · Explainable AI · GIS intelligence · Intervention workflow
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              SYSTEM ONLINE
            </div>
            <span
              className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${
                isAdmin
                  ? 'bg-indigo-50 text-indigo-700 border-indigo-100'
                  : 'bg-slate-50 text-slate-600 border-slate-200'
              }`}
            >
              {isAdmin ? 'Admin' : 'User'}
            </span>

            <div className="relative" ref={panelRef}>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                className="relative p-2 rounded-lg hover:bg-slate-100 text-slate-500 transition-colors"
              >
                <Bell size={18} />
                {alerts.length > 0 && (
                  <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">
                    {alerts.length}
                  </span>
                )}
              </button>

              {open && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-xl border border-slate-200 shadow-xl z-50 overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
                    <div>
                      <p className="text-sm font-semibold text-slate-800">Notifications</p>
                      <p className="text-[11px] text-slate-400">{alerts.length} active alerts</p>
                    </div>
                    {alerts.length > 0 && (
                      <button type="button" onClick={clearAll} className="text-xs text-indigo-600 font-medium">
                        Clear all
                      </button>
                    )}
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {alerts.length === 0 ? (
                      <div className="px-4 py-10 text-center text-sm text-slate-400">No new notifications</div>
                    ) : (
                      alerts.map((alert) => (
                        <div key={alert.id} className="flex gap-3 px-4 py-3 border-b border-slate-50 hover:bg-slate-50">
                          <div className="mt-0.5">{alertIcon(alert.type)}</div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-slate-800">{alert.title}</p>
                            <p className="text-xs text-slate-500 mt-0.5">{alert.message}</p>
                            <p className="text-[10px] text-slate-400 mt-1">{alert.time}</p>
                          </div>
                          <button type="button" onClick={() => clearOne(alert.id)} className="text-slate-300 hover:text-slate-500">
                            <X size={14} />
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
              className="flex items-center gap-1.5 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg"
            >
              <RefreshCw size={14} />
              Refresh
            </button>
            <div className="w-8 h-8 rounded-full bg-brand text-white flex items-center justify-center text-xs font-semibold">
              {initial}
            </div>
          </div>
        </header>
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}