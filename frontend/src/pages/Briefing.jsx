import { Link } from 'react-router-dom'
import { AlertTriangle, ArrowRight, ClipboardList, Star, Activity } from 'lucide-react'

const CRITICAL = [
  { id: 'LA-RJ-2023-0123', name: 'Airport Project - Jaipur', stage: 'Award', score: 69.8, action: 'Escalate compensation & legal cell review' },
  { id: 'LA-MP-2021-0089', name: 'Power Plant - Singrauli', stage: 'Award', score: 61.4, action: 'Verify R&R readiness before possession push' },
  { id: 'LA-BR-2020-0048', name: 'Railway Project - Patna', stage: 'Possession', score: 58.2, action: 'Field verification of remaining parcels' },
]

function todayLabel() {
  return new Date().toLocaleDateString('en-IN', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  })
}

function watchCount() {
  try {
    return JSON.parse(localStorage.getItem('la_watchlist') || '[]').length
  } catch {
    return 0
  }
}

export default function Briefing() {
  const name = localStorage.getItem('userName') || 'Officer'
  const watched = watchCount()

  return (
    <div className="space-y-5 max-w-4xl">
      <div className="bg-[#000080] text-white rounded-lg p-5 sm:p-6">
        <p className="text-[11px] text-blue-200 uppercase tracking-wide">Daily briefing · दैनिक सार</p>
        <h1 className="text-xl font-bold mt-1">Good day, {name}</h1>
        <p className="text-sm text-blue-100 mt-1">{todayLabel()}</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white border rounded-lg p-4">
          <p className="text-[11px] text-slate-500">High risk files</p>
          <p className="text-2xl font-bold text-red-600 mt-1">33</p>
        </div>
        <div className="bg-white border rounded-lg p-4">
          <p className="text-[11px] text-slate-500">On watchlist</p>
          <p className="text-2xl font-bold text-amber-600 mt-1">{watched}</p>
        </div>
        <div className="bg-white border rounded-lg p-4">
          <p className="text-[11px] text-slate-500">Avg risk score</p>
          <p className="text-2xl font-bold mt-1">33.7</p>
        </div>
        <div className="bg-white border rounded-lg p-4">
          <p className="text-[11px] text-slate-500">AI status</p>
          <p className="text-sm font-bold text-emerald-600 mt-2">Online</p>
        </div>
      </div>

      <div className="bg-white border rounded-lg overflow-hidden">
        <div className="px-4 py-3 border-b bg-slate-50 flex items-center gap-2">
          <AlertTriangle size={16} className="text-red-500" />
          <h2 className="text-sm font-bold">Top priority today</h2>
        </div>
        <ul className="divide-y">
          {CRITICAL.map((c, i) => (
            <li key={c.id} className="px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-2">
              <span className="text-xs font-bold text-slate-400">#{i + 1}</span>
              <div className="flex-1">
                <Link to={`/projects/${c.id}`} className="text-sm font-semibold text-[#000080] hover:underline">
                  {c.id}
                </Link>
                <p className="text-xs text-slate-600">{c.name} · {c.stage} · {c.score}</p>
                <p className="text-xs text-slate-500 mt-1">{c.action}</p>
              </div>
              <Link to={`/projects/${c.id}`} className="text-xs font-semibold text-[#000080] inline-flex items-center gap-1">
                Open <ArrowRight size={12} />
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="grid sm:grid-cols-3 gap-3">
        <Link to="/watchlist" className="bg-white border rounded-lg p-4 flex gap-3">
          <Star className="text-amber-500" size={18} />
          <div>
            <p className="text-sm font-bold">Watchlist</p>
            <p className="text-xs text-slate-500">Starred files</p>
          </div>
        </Link>
        <Link to="/projects" className="bg-white border rounded-lg p-4 flex gap-3">
          <ClipboardList className="text-[#000080]" size={18} />
          <div>
            <p className="text-sm font-bold">Projects</p>
            <p className="text-xs text-slate-500">All files</p>
          </div>
        </Link>
        <Link to="/prediction" className="bg-white border rounded-lg p-4 flex gap-3">
          <Activity className="text-emerald-600" size={18} />
          <div>
            <p className="text-sm font-bold">Prediction</p>
            <p className="text-xs text-slate-500">Refresh scores</p>
          </div>
        </Link>
      </div>
    </div>
  )
}