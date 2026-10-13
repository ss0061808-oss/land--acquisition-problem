import { useEffect, useMemo, useState } from 'react'
import { Search, Filter } from 'lucide-react'
import { getProjects } from '../services/api'

function RiskBadge({ risk }) {
  const r = (risk || '').toLowerCase()
  const cls =
    r === 'high'
      ? 'bg-red-100 text-red-700'
      : r === 'medium'
      ? 'bg-amber-100 text-amber-700'
      : 'bg-emerald-100 text-emerald-700'
  return (
    <span className={`text-xs font-semibold px-2 py-0.5 rounded ${cls}`}>
      {risk || '—'}
    </span>
  )
}

export default function Projects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [state, setState] = useState('All')
  const [stage, setStage] = useState('All')
  const [risk, setRisk] = useState('All')

  useEffect(() => {
    getProjects()
      .then((data) => {
        const list = Array.isArray(data) ? data : []
        setProjects(
          list.map((p) => ({
            id: p.project_id || p.id || '—',
            name: p.project_name || '—',
            type: p.project_type || '—',
            state: p.state || '—',
            district: p.district || '—',
            stage: p.current_stage || '—',
            score: p.risk_score ?? 0,
            risk: p.risk_category || 'Low',
            delayed: (p.risk_category || '').toLowerCase() === 'high',
            families: p.affected_families ?? 0,
            area: p.land_area_ha ?? 0,
          }))
        )
      })
      .catch((err) => {
        console.error(err)
        setProjects([])
      })
      .finally(() => setLoading(false))
  }, [])

  const STATES = useMemo(
    () => ['All', ...new Set(projects.map((p) => p.state).filter(Boolean))],
    [projects]
  )
  const STAGES = useMemo(
    () => ['All', ...new Set(projects.map((p) => p.stage).filter(Boolean))],
    [projects]
  )
  const RISKS = ['All', 'High', 'Medium', 'Low']

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const q = search.toLowerCase()
      const matchSearch =
        !q ||
        p.id.toLowerCase().includes(q) ||
        p.name.toLowerCase().includes(q) ||
        p.district.toLowerCase().includes(q)
      const matchState = state === 'All' || p.state === state
      const matchStage = stage === 'All' || p.stage === stage
      const matchRisk = risk === 'All' || p.risk === risk
      return matchSearch && matchState && matchStage && matchRisk
    })
  }, [projects, search, state, stage, risk])

  const counts = useMemo(
    () => ({
      total: projects.length,
      high: projects.filter((p) => p.risk === 'High').length,
      medium: projects.filter((p) => p.risk === 'Medium').length,
      low: projects.filter((p) => p.risk === 'Low').length,
      delayed: projects.filter((p) => p.delayed).length,
    }),
    [projects]
  )

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-slate-500">
        Loading projects...
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Portfolio</p>
        <h1 className="text-xl font-bold text-slate-800 mt-0.5">Projects</h1>
        <p className="text-sm text-slate-500 mt-1">
          All land acquisition projects from database with risk scores.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="bg-blue-50 border border-blue-100 rounded-lg px-4 py-2 text-sm">
          <span className="text-blue-600 font-semibold">{counts.total}</span>{' '}
          <span className="text-blue-600">Total</span>
        </div>
        <div className="bg-red-50 border border-red-100 rounded-lg px-4 py-2 text-sm">
          <span className="text-red-600 font-semibold">{counts.high}</span>{' '}
          <span className="text-red-600">High</span>
        </div>
        <div className="bg-amber-50 border border-amber-100 rounded-lg px-4 py-2 text-sm">
          <span className="text-amber-600 font-semibold">{counts.medium}</span>{' '}
          <span className="text-amber-600">Medium</span>
        </div>
        <div className="bg-emerald-50 border border-emerald-100 rounded-lg px-4 py-2 text-sm">
          <span className="text-emerald-600 font-semibold">{counts.low}</span>{' '}
          <span className="text-emerald-600">Low</span>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm">
          <span className="text-slate-600 font-semibold">{counts.delayed}</span>{' '}
          <span className="text-slate-500">Delayed</span>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
        <div className="flex items-center gap-2 mb-3 text-sm font-semibold text-slate-700">
          <Filter size={16} />
          Filters
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search ID, name, district..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-slate-200 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
            />
          </div>
          <select
            value={state}
            onChange={(e) => setState(e.target.value)}
            className="border border-slate-200 rounded-lg px-3 py-2 text-sm"
          >
            {STATES.map((s) => (
              <option key={s} value={s}>{s === 'All' ? 'All States' : s}</option>
            ))}
          </select>
          <select
            value={stage}
            onChange={(e) => setStage(e.target.value)}
            className="border border-slate-200 rounded-lg px-3 py-2 text-sm"
          >
            {STAGES.map((s) => (
              <option key={s} value={s}>{s === 'All' ? 'All Stages' : s}</option>
            ))}
          </select>
          <select
            value={risk}
            onChange={(e) => setRisk(e.target.value)}
            className="border border-slate-200 rounded-lg px-3 py-2 text-sm"
          >
            {RISKS.map((r) => (
              <option key={r} value={r}>{r === 'All' ? 'All Risk Levels' : r + ' Risk'}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-x-auto">
        <table className="w-full text-sm min-w-[1000px]">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-left text-[11px] text-slate-500 uppercase tracking-wide">
              <th className="px-4 py-3 font-semibold">Project ID</th>
              <th className="px-4 py-3 font-semibold">Project Name</th>
              <th className="px-4 py-3 font-semibold">Type</th>
              <th className="px-4 py-3 font-semibold">State</th>
              <th className="px-4 py-3 font-semibold">District</th>
              <th className="px-4 py-3 font-semibold">Stage</th>
              <th className="px-4 py-3 font-semibold">Risk</th>
              <th className="px-4 py-3 font-semibold">Score</th>
              <th className="px-4 py-3 font-semibold">Families</th>
              <th className="px-4 py-3 font-semibold">Area (Ha)</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={11} className="px-4 py-10 text-center text-slate-400">
                  No projects found. Check backend / database.
                </td>
              </tr>
            ) : (
              filtered.map((p) => (
                <tr key={p.id} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="px-4 py-2.5 font-medium text-slate-700 whitespace-nowrap">{p.id}</td>
                  <td className="px-4 py-2.5 text-slate-700">{p.name}</td>
                  <td className="px-4 py-2.5 text-slate-600">{p.type}</td>
                  <td className="px-4 py-2.5 text-slate-600">{p.state}</td>
                  <td className="px-4 py-2.5 text-slate-600">{p.district}</td>
                  <td className="px-4 py-2.5">
                    <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded">{p.stage}</span>
                  </td>
                  <td className="px-4 py-2.5"><RiskBadge risk={p.risk} /></td>
                  <td className="px-4 py-2.5 font-semibold text-slate-800">{p.score}</td>
                  <td className="px-4 py-2.5 text-slate-600">{p.families}</td>
                  <td className="px-4 py-2.5 text-slate-600">{p.area}</td>
                  <td className="px-4 py-2.5">
                    {p.delayed ? (
                      <span className="text-xs font-medium text-red-600 bg-red-50 px-2 py-0.5 rounded">Delayed</span>
                    ) : (
                      <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">On Track</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}