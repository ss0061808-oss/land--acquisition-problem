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
  HelpCircle,
  User,
  Users,
  Star,
  ClipboardList,
  UserCog,
  X,
} from 'lucide-react'

const allNavItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', roles: ['admin', 'project_officer', 'field_officer'] },
  { to: '/projects', icon: FolderKanban, label: 'Projects', roles: ['admin', 'project_officer', 'field_officer'] },
  { to: '/prediction', icon: Brain, label: 'AI Prediction', roles: ['admin', 'project_officer'] },
  { to: '/gis', icon: Map, label: 'GIS Risk Map', roles: ['admin', 'project_officer'] },
  { to: '/analytics', icon: BarChart3, label: 'Analytics', roles: ['admin', 'project_officer'] },
  { to: '/recommendations', icon: Lightbulb, label: 'Recommendations', roles: ['admin', 'project_officer', 'field_officer'] },
  { to: '/reports', icon: FileText, label: 'Reports', roles: ['admin', 'project_officer'] },
  { to: '/data', icon: Database, label: 'Data Management', roles: ['admin'] },
  { to: '/ml', icon: Cpu, label: 'ML Model', roles: ['admin'] },
  { to: '/team', icon: Users, label: 'Team', roles: ['admin', 'project_officer'] },
  { to: '/profile', icon: User, label: 'My Profile', roles: ['admin', 'project_officer', 'field_officer'] },
  { to: '/help', icon: HelpCircle, label: 'Help', roles: ['admin', 'project_officer', 'field_officer'] },
  { to: '/watchlist', icon: Star, label: 'Watchlist', roles: ['admin', 'project_officer', 'field_officer'] },
  { to: '/briefing', icon: ClipboardList, label: 'Briefing', roles: ['admin', 'project_officer', 'field_officer'] },
  { to: '/users', icon: UserCog, label: 'Manage Users', roles: ['admin'] },
  
]

const ROLE_LABEL = {
  admin: 'Administrator',
  project_officer: 'Project Officer',
  field_officer: 'Field Officer',
}

export default function Sidebar({ mobileOpen = false, onNavigate }) {
  const navigate = useNavigate()
  const role = localStorage.getItem('role') || 'field_officer'
  const name = localStorage.getItem('userName') || 'User'
  const navItems = allNavItems.filter((item) => item.roles.includes(role))
  const initial = name.charAt(0).toUpperCase()

  const handleLogout = () => {
    ;['isLoggedIn', 'role', 'userName', 'username', 'access_token'].forEach((k) =>
      localStorage.removeItem(k)
    )
    navigate('/', { replace: true })
  }

  const linkClick = () => {
    if (onNavigate) onNavigate()
  }

  return (
    <aside
      className={`w-64 h-screen bg-sidebar text-slate-300 flex flex-col fixed left-0 top-0 z-50 overflow-hidden transition-transform duration-200
        md:translate-x-0
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}
    >
      <div className="shrink-0 px-5 py-4 border-b border-slate-700/50 flex items-start justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-slate-950 border-2 border-amber-500 flex items-center justify-center">
            <Activity className="w-4 h-4 text-amber-400" />
          </div>
          <div>
            <div className="text-white font-semibold text-sm">LA Predict</div>
            <div className="text-[10px] text-slate-400">Gov decision support · SIH26017</div>
          </div>
        </div>
        <button type="button" className="md:hidden p-1 text-slate-400" onClick={onNavigate} aria-label="Close">
          <X size={18} />
        </button>
      </div>

      <div className="shrink-0 px-4 py-3">
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs text-emerald-400 font-medium">AI MONITORING ONLINE</span>
        </div>
      </div>

      <nav className="flex-1 min-h-0 px-3 py-1 space-y-0.5 overflow-y-auto">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            onClick={linkClick}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                isActive
                  ? 'bg-slate-800 text-amber-400 border border-slate-600'
                  : 'text-slate-400 hover:bg-sidebar-hover hover:text-slate-200'
              }`
            }
          >
            <Icon size={18} className="shrink-0" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="shrink-0 px-4 py-3 border-t border-slate-700/50 bg-sidebar">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center text-xs font-semibold text-white">
            {initial}
          </div>
          <div className="min-w-0">
            <div className="text-xs text-white font-medium truncate">{name}</div>
            <div className="text-[10px] text-slate-500">{ROLE_LABEL[role] || role}</div>
          </div>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-2 w-full px-2 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-700/50"
        >
          <LogOut size={14} />
          Sign out
        </button>
      </div>
    </aside>
  )
}