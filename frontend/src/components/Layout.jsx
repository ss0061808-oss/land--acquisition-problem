import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import { Bell, RefreshCw } from 'lucide-react'

export default function Layout() {
  const name = localStorage.getItem('userName') || 'User'
  const role = localStorage.getItem('role') || 'user'
  const initial = name.charAt(0).toUpperCase()
  const isAdmin = role === 'admin'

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
            <button type="button" className="p-2 rounded-lg hover:bg-slate-100 text-slate-500">
              <Bell size={18} />
            </button>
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
