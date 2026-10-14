import { useEffect, useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import { Bell, RefreshCw } from 'lucide-react'
import { getAlerts } from '../services/api'

export default function Layout() {
  const name = localStorage.getItem('userName') || 'User'
  const role = localStorage.getItem('role') || 'user'
  const initial = name.charAt(0).toUpperCase()
  const isAdmin = role === 'admin'

  const [alerts, setAlerts] = useState([])
  const [openBell, setOpenBell] = useState(false)

  useEffect(() => {
    getAlerts()
      .then((data) => {
        const list = Array.isArray(data) ? data : data?.alerts || []
        setAlerts(list)
      })
      .catch(() => setAlerts([]))
  }, [])

  const highCount = alerts.filter((a) => {
    const r = (a.risk_category || a.risk || a.severity || '').toString().toLowerCase()
    return r === 'high' || (a.risk_score != null && Number(a.risk_score) >= 60)
  }).length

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

            {/* Bell + dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenBell((v) => !v)}
                className="relative p-2 rounded-lg hover:bg-slate-100 text-slate-500"
              >
                <Bell size={18} />
                {highCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center font-semibold">
                    {highCount}
                  </span>
                )}
              </button>

              {openBell && (
                <div className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-xl shadow-lg z-50 max-h-96 overflow-y-auto">
                  <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                    <span className="font-semibold text-sm text-slate-800">
                      High Risk Alerts
                    </span>
                    <span className="text-xs text-red-600 font-medium">{highCount}</span>
                  </div>
                  {alerts.length === 0 ? (
                    <p className="p-4 text-sm text-slate-400">No alerts right now</p>
                  ) : (
                    alerts.slice(0, 10).map((a, i) => (
                      <div
                        key={a.id || a.project_id || i}
                        className="px-4 py-3 border-b border-slate-50 text-sm hover:bg-slate-50"
                      >
                        <div className="font-medium text-slate-800">
                          {a.project_name || a.name || a.project_id || 'Project'}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">
                          Risk: {a.risk_score ?? a.score ?? '—'} ·{' '}
                          {a.risk_category || a.risk || 'High'}
                        </div>
                        <div className="text-xs text-red-600 mt-1">
                          {a.reason || a.message || 'Requires attention'}
                        </div>
                      </div>
                    ))
                  )}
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