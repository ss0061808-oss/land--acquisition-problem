import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  FolderKanban,
  Brain,
  Map,
  BarChart3,
  Lightbulb,
  FileText,
  Database,
  Cpu,
  LogOut,
  Activity,
} from 'lucide-react'

const allNavItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', roles: ['admin', 'user'] },
  { to: '/projects', icon: FolderKanban, label: 'Projects', roles: ['admin', 'user'] },
  { to: '/prediction', icon: Brain, label: 'AI Prediction', roles: ['admin', 'user'] },
  { to: '/gis', icon: Map, label: 'GIS Risk Map', roles: ['admin', 'user'] },
  { to: '/analytics', icon: BarChart3, label: 'Analytics', roles: ['admin', 'user'] },
  { to: '/recommendations', icon: Lightbulb, label: 'Recommendations', roles: ['admin', 'user'] },
  { to: '/reports', icon: FileText, label: 'Reports', roles: ['admin', 'user'] },
  { to: '/data', icon: Database, label: 'Data Management', roles: ['admin'] },
  { to: '/ml', icon: Cpu, label: 'ML Model', roles: ['admin'] },
  { to: '/create-project', icon: FolderKanban, label: 'Create Project', roles: ['admin'] },
]

export default function Sidebar() {
  const navigate = useNavigate()
 const role = (localStorage.getItem('role') || 'user').toLowerCase()
  const name = localStorage.getItem('userName') || 'User'
  const navItems = allNavItems.filter((item) => item.roles.includes(role))
  const initial = name.charAt(0).toUpperCase()
  const isAdmin = role === 'admin'

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn')
    localStorage.removeItem('role')
    localStorage.removeItem('userName')
    localStorage.removeItem('username')
    navigate('/', { replace: true })
  }

  return (
    <aside className="w-64 min-h-screen bg-sidebar text-slate-300 flex flex-col fixed left-0 top-0 z-40">
      <div className="px-5 py-5 border-b border-slate-700/50">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-brand flex items-center justify-center">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="text-white font-semibold text-sm leading-tight">LA Predict</div>
            <div className="text-[11px] text-slate-400">SIH 2026 · SIH26017</div>
          </div>
        </div>
      </div>

      <div className="px-4 py-3">
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span className="text-xs text-emerald-400 font-medium">AI MONITORING ONLINE</span>
        </div>
      </div>

      <nav className="flex-1 px-3 py-2 space-y-0.5 overflow-y-auto">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                isActive
                  ? 'bg-brand text-white shadow-lg shadow-indigo-500/20'
                  : 'text-slate-400 hover:bg-sidebar-hover hover:text-slate-200'
              }`
            }
          >
            <Icon size={18} className="shrink-0" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="px-4 py-4 border-t border-slate-700/50">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center text-xs font-semibold text-white">
            {initial}
          </div>
          <div className="min-w-0">
            <div className="text-xs text-white font-medium truncate">{name}</div>
            <div className="text-[10px] text-slate-500">
              {isAdmin ? 'Administrator' : 'Standard User'}
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-2 text-xs text-slate-500 hover:text-slate-300 transition-colors w-full px-1"
        >
          <LogOut size={14} />
          Sign out
        </button>
      </div>
    </aside>
  )
}
