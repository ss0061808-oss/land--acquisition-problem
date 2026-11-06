import { Link, useNavigate } from 'react-router-dom'
import { useMemo, useState, useEffect } from 'react'
import { Search, Plus, Pencil, Trash2, ClipboardList, X, Star, Eye } from 'lucide-react'

const SEED = [
  { id: 'LA-RJ-2023-0123', name: 'Airport Project - Jaipur', type: 'Airport', state: 'Rajasthan', district: 'Jaipur', stage: 'Award', score: 69.8, risk: 'High', delayed: true, families: 210, area: 320, progress: 40, legal: 3, court: 1, compensation: 42 },
  { id: 'LA-BR-2020-0048', name: 'Railway Project - Patna', type: 'Railway', state: 'Bihar', district: 'Patna', stage: 'Possession', score: 58.2, risk: 'High', delayed: true, families: 320, area: 185, progress: 55, legal: 2, court: 2, compensation: 55 },
  { id: 'LA-WB-2020-0036', name: 'Highway Project - Howrah', type: 'Highway', state: 'West Bengal', district: 'Howrah', stage: 'Possession', score: 56.8, risk: 'High', delayed: true, families: 185, area: 145, progress: 48, legal: 2, court: 1, compensation: 48 },
  { id: 'LA-MP-2021-0089', name: 'Power Plant - Singrauli', type: 'Power Plant', state: 'Madhya Pradesh', district: 'Singrauli', stage: 'Award', score: 61.4, risk: 'High', delayed: true, families: 450, area: 510, progress: 35, legal: 4, court: 2, compensation: 35 },
  { id: 'LA-UP-2022-0156', name: 'Industrial Corridor - Noida', type: 'Industrial Corridor', state: 'Uttar Pradesh', district: 'Gautam Buddha Nagar', stage: 'Declaration', score: 54.1, risk: 'High', delayed: true, families: 280, area: 890, progress: 60, legal: 1, court: 1, compensation: 60 },
  { id: 'LA-MH-2023-0201', name: 'Smart City - Pune Ring', type: 'Smart City', state: 'Maharashtra', district: 'Pune', stage: 'SIA', score: 28.4, risk: 'Low', delayed: false, families: 90, area: 120, progress: 70, legal: 0, court: 0, compensation: 80 },
  { id: 'LA-KA-2022-0088', name: 'Metro - Bengaluru Phase 3', type: 'Urban Metro', state: 'Karnataka', district: 'Bengaluru', stage: 'Survey', score: 41.2, risk: 'Medium', delayed: false, families: 150, area: 65, progress: 52, legal: 1, court: 0, compensation: 65 },
]

const STATES = [
  ['Rajasthan', 'RJ', 'Jaipur'], ['Bihar', 'BR', 'Patna'], ['West Bengal', 'WB', 'Howrah'],
  ['Madhya Pradesh', 'MP', 'Bhopal'], ['Uttar Pradesh', 'UP', 'Lucknow'], ['Maharashtra', 'MH', 'Nagpur'],
  ['Karnataka', 'KA', 'Mysuru'], ['Odisha', 'OD', 'Cuttack'], ['Kerala', 'KL', 'Kochi'],
  ['Gujarat', 'GJ', 'Vadodara'], ['Tamil Nadu', 'TN', 'Coimbatore'], ['Assam', 'AS', 'Guwahati'],
]
const TYPES = ['Highway', 'Railway', 'Airport', 'Power Plant', 'Industrial Corridor', 'Metro', 'Irrigation', 'Port']
const STAGES = ['SIA', 'Notification', 'Survey', 'Declaration', 'Award', 'Possession', 'RR', 'Completed']
const RISKS = ['High', 'Medium', 'Low']

function buildDemoPortfolio() {
  const list = [...SEED]
  for (let i = 1; i <= 48; i++) {
    const [state, code, district] = STATES[i % STATES.length]
    const type = TYPES[i % TYPES.length]
    const stage = STAGES[i % STAGES.length]
    const risk = RISKS[i % 3]
    const score = risk === 'High' ? 55 + (i % 20) : risk === 'Medium' ? 35 + (i % 18) : 15 + (i % 15)
    const id = `LA-${code}-2024-${String(100 + i).padStart(4, '0')}`
    if (list.some((p) => p.id === id)) continue
    list.push({
      id, name: `${type} Project - ${district}`, type, state, district, stage,
      score: Number(score.toFixed(1)), risk,
      delayed: risk === 'High' || (risk === 'Medium' && i % 2 === 0),
      families: 50 + (i * 7) % 400, area: 30 + (i * 11) % 500, progress: 10 + (i * 13) % 85,
      legal: risk === 'High' ? 1 + (i % 4) : i % 2, court: risk === 'High' ? i % 3 : 0,
      compensation: 30 + (i * 5) % 60,
    })
  }
  return list
}

function loadProjects() {
  try {
    const raw = localStorage.getItem('la_projects_override')
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.length) return parsed
    }
  } catch (_) {}
  const demo = buildDemoPortfolio()
  localStorage.setItem('la_projects_override', JSON.stringify(demo))
  return demo
}

function persist(list) {
  localStorage.setItem('la_projects_override', JSON.stringify(list))
}

function RiskBadge({ risk }) {
  const cls = risk === 'High' ? 'bg-red-50 text-red-700' : risk === 'Medium' ? 'bg-amber-50 text-amber-700' : 'bg-emerald-50 text-emerald-700'
  return <span className={`text-xs font-semibold px-2 py-0.5 rounded ${cls}`}>{risk}</span>
}

const emptyForm = { name: '', type: 'Highway', state: '', district: '', stage: 'SIA', families: 100, area: 50, progress: 10, risk: 'Medium', score: 40, delayed: false }

export default function Projects() {
  const navigate = useNavigate()
  const role = localStorage.getItem('role') || 'field_officer'
  const canCreate = role === 'admin' || role === 'project_officer'
  const canEditFull = role === 'admin' || role === 'project_officer'
  const canDelete = role === 'admin'

  const [watchIds, setWatchIds] = useState(() => {
    try { return JSON.parse(localStorage.getItem('la_watchlist') || '[]') } catch { return [] }
  })
  const toggleWatch = (e, id) => {
    e.stopPropagation()
    setWatchIds((list) => {
      const next = list.includes(id) ? list.filter((x) => x !== id) : [...list, id]
      localStorage.setItem('la_watchlist', JSON.stringify(next))
      return next
    })
  }

  const [projects, setProjects] = useState(loadProjects)
  const [q, setQ] = useState('')
  const [riskFilter, setRiskFilter] = useState('All')
  const [modal, setModal] = useState(null)
  const [active, setActive] = useState(null)
  const [form, setForm] = useState(emptyForm)

  useEffect(() => { persist(projects) }, [projects])

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchQ = !q || [p.id, p.name, p.state, p.district || ''].some((x) => x.toLowerCase().includes(q.toLowerCase()))
      return matchQ && (riskFilter === 'All' || p.risk === riskFilter)
    })
  }, [projects, q, riskFilter])

  const openCreate = () => { setForm(emptyForm); setActive(null); setModal('create') }
  const openEdit = (e, p) => {
    e.stopPropagation()
    setActive(p)
    setForm({ name: p.name, type: p.type, state: p.state, district: p.district, stage: p.stage, families: p.families, area: p.area, progress: p.progress ?? 0, risk: p.risk || 'Medium', score: p.score ?? 40, delayed: !!p.delayed })
    setModal('edit')
  }
  const openProgress = (e, p) => {
    e.stopPropagation()
    setActive(p)
    setForm({ ...emptyForm, stage: p.stage, progress: p.progress ?? 0, risk: p.risk || 'Medium', score: p.score ?? 40, delayed: !!p.delayed })
    setModal('progress')
  }
  const handleDelete = (e, p) => {
    e.stopPropagation()
    if (!canDelete) return
    if (!window.confirm(`Delete project ${p.id}?`)) return
    setProjects((list) => list.filter((x) => x.id !== p.id))
  }

  const saveCreate = (e) => {
    e.preventDefault()
    const code = (form.state || 'XX').slice(0, 2).toUpperCase()
    const id = `LA-${code}-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 9000) + 1000)}`
    setProjects((list) => [{ id, name: form.name || 'New Project', type: form.type, state: form.state || '—', district: form.district || '—', stage: form.stage, families: Number(form.families) || 0, area: Number(form.area) || 0, progress: Number(form.progress) || 0, risk: form.risk, score: Number(form.score) || 40, delayed: !!form.delayed, legal: 0, court: 0, compensation: 50 }, ...list])
    setModal(null)
  }
  const saveEdit = (e) => {
    e.preventDefault()
    if (!active) return
    setProjects((list) => list.map((p) => p.id === active.id ? { ...p, name: form.name, type: form.type, state: form.state, district: form.district, stage: form.stage, families: Number(form.families) || 0, area: Number(form.area) || 0, progress: Number(form.progress) || 0, risk: form.risk, score: Number(form.score) || 40, delayed: !!form.delayed } : p))
    setModal(null)
  }
  const saveProgress = (e) => {
    e.preventDefault()
    if (!active) return
    setProjects((list) => list.map((p) => p.id === active.id ? { ...p, stage: form.stage, progress: Number(form.progress) || 0, risk: form.risk, score: Number(form.score) || p.score, delayed: !!form.delayed } : p))
    setModal(null)
  }

  const roleTitle = role === 'admin' ? 'Administrator · full portfolio control' : role === 'project_officer' ? 'Project Officer · create, edit, open case files' : 'Field Officer · open case file & update progress'
  const roleHint = role === 'admin' ? 'Click any row to open full case file. Create / edit / delete enabled.' : role === 'project_officer' ? 'Click any row to open case file. Create & edit enabled.' : 'Click any row to open case file. Use Progress for field updates.'

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#000080]">Portfolio</p>
          <h1 className="text-xl font-bold text-slate-900 mt-0.5">Projects</h1>
          <p className="text-sm text-slate-500 mt-1">{roleTitle}</p>
          <p className="text-xs text-slate-400 mt-0.5">{roleHint}</p>
        </div>
        {canCreate && (
          <button type="button" onClick={openCreate} className="inline-flex items-center gap-1.5 text-xs font-semibold bg-[#000080] text-white px-3 py-2 rounded-lg">
            <Plus size={14} /> Create Project
          </button>
        )}
      </div>

      <div className="text-[11px] text-slate-600 bg-white border rounded-lg px-3 py-2">
        Showing <b>{filtered.length}</b> of <b>{projects.length}</b> · ML reference 1200 · Role: <b>{role.replace('_', ' ')}</b>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search ID, name, state…" className="w-full border rounded-lg pl-9 pr-3 py-2 text-sm" />
        </div>
        <select value={riskFilter} onChange={(e) => setRiskFilter(e.target.value)} className="border rounded-lg px-3 py-2 text-sm bg-white">
          <option>All</option><option>High</option><option>Medium</option><option>Low</option>
        </select>
      </div>

      <div className="bg-white rounded-xl border shadow-sm overflow-x-auto">
        <table className="w-full text-sm min-w-[900px]">
          <thead>
            <tr className="text-left text-[11px] uppercase text-slate-500 border-b bg-slate-50">
              <th className="px-3 py-2.5">ID</th><th className="px-3 py-2.5">Name</th><th className="px-3 py-2.5">State</th>
              <th className="px-3 py-2.5">Stage</th><th className="px-3 py-2.5">Risk</th><th className="px-3 py-2.5">Progress</th>
              <th className="px-3 py-2.5">Status</th><th className="px-3 py-2.5">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} onClick={() => navigate(`/projects/${p.id}`)} className="border-b hover:bg-blue-50/50 cursor-pointer">
                <td className="px-3 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <button type="button" onClick={(e) => toggleWatch(e, p.id)} className="p-0.5">
                      <Star size={14} className={watchIds.includes(p.id) ? 'text-amber-500 fill-amber-500' : 'text-slate-300'} />
                    </button>
                    <Link to={`/projects/${p.id}`} onClick={(e) => e.stopPropagation()} className="text-[#000080] font-semibold font-mono text-xs hover:underline">{p.id}</Link>
                  </div>
                </td>
                <td className="px-3 py-2.5 font-medium">{p.name}</td>
                <td className="px-3 py-2.5">{p.state}</td>
                <td className="px-3 py-2.5"><span className="text-xs bg-slate-100 px-2 py-0.5 rounded">{p.stage}</span></td>
                <td className="px-3 py-2.5"><RiskBadge risk={p.risk} /></td>
                <td className="px-3 py-2.5">{p.progress ?? 0}%</td>
                <td className="px-3 py-2.5">
                  {p.delayed
                    ? <span className="text-xs font-semibold text-red-600 bg-red-50 px-2 py-0.5 rounded">Delayed</span>
                    : <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">On Track</span>}
                </td>
                <td className="px-3 py-2.5" onClick={(e) => e.stopPropagation()}>
                  <div className="flex flex-wrap gap-1">
                    <Link to={`/projects/${p.id}`} className="inline-flex items-center gap-1 text-[11px] font-medium bg-slate-100 px-2 py-1 rounded"><Eye size={12} /> Open</Link>
                    {canEditFull && <button type="button" onClick={(e) => openEdit(e, p)} className="inline-flex items-center gap-1 text-[11px] font-medium text-indigo-600 bg-indigo-50 px-2 py-1 rounded"><Pencil size={12} /> Edit</button>}
                    <button type="button" onClick={(e) => openProgress(e, p)} className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-700 bg-amber-50 px-2 py-1 rounded"><ClipboardList size={12} /> Progress</button>
                    {canDelete && <button type="button" onClick={(e) => handleDelete(e, p)} className="inline-flex items-center gap-1 text-[11px] font-medium text-red-600 bg-red-50 px-2 py-1 rounded"><Trash2 size={12} /> Delete</button>}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
          <div className="bg-white rounded-2xl border shadow-xl w-full max-w-lg p-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold">
                {modal === 'create' && 'Create Project'}
                {modal === 'edit' && `Edit · ${active?.id}`}
                {modal === 'progress' && `Update Progress · ${active?.id}`}
              </h2>
              <button type="button" onClick={() => setModal(null)}><X size={18} /></button>
            </div>
            {modal === 'progress' ? (
              <form onSubmit={saveProgress} className="space-y-3">
                <div><label className="text-xs text-slate-500">Stage</label>
                  <select className="mt-1 w-full border rounded-lg px-3 py-2 text-sm" value={form.stage} onChange={(e) => setForm((f) => ({ ...f, stage: e.target.value }))}>{STAGES.map((s) => <option key={s}>{s}</option>)}</select>
                </div>
                <div><label className="text-xs text-slate-500">Progress %</label>
                  <input type="number" className="mt-1 w-full border rounded-lg px-3 py-2 text-sm" value={form.progress} onChange={(e) => setForm((f) => ({ ...f, progress: e.target.value }))} />
                </div>
                <div><label className="text-xs text-slate-500">Risk</label>
                  <select className="mt-1 w-full border rounded-lg px-3 py-2 text-sm" value={form.risk} onChange={(e) => setForm((f) => ({ ...f, risk: e.target.value }))}>{RISKS.map((r) => <option key={r}>{r}</option>)}</select>
                </div>
                <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={!!form.delayed} onChange={(e) => setForm((f) => ({ ...f, delayed: e.target.checked }))} /> Mark delayed</label>
                <button type="submit" className="w-full bg-amber-600 text-white font-semibold py-2 rounded-lg text-sm">Save progress</button>
              </form>
            ) : (
              <form onSubmit={modal === 'create' ? saveCreate : saveEdit} className="space-y-3">
                <div><label className="text-xs text-slate-500">Name</label>
                  <input className="mt-1 w-full border rounded-lg px-3 py-2 text-sm" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} required /></div>
                <div className="grid grid-cols-2 gap-2">
                  <div><label className="text-xs text-slate-500">Type</label>
                    <select className="mt-1 w-full border rounded-lg px-3 py-2 text-sm" value={form.type} onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))}>{TYPES.map((t) => <option key={t}>{t}</option>)}</select></div>
                  <div><label className="text-xs text-slate-500">Stage</label>
                    <select className="mt-1 w-full border rounded-lg px-3 py-2 text-sm" value={form.stage} onChange={(e) => setForm((f) => ({ ...f, stage: e.target.value }))}>{STAGES.map((s) => <option key={s}>{s}</option>)}</select></div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div><label className="text-xs text-slate-500">State</label>
                    <input className="mt-1 w-full border rounded-lg px-3 py-2 text-sm" value={form.state} onChange={(e) => setForm((f) => ({ ...f, state: e.target.value }))} /></div>
                  <div><label className="text-xs text-slate-500">District</label>
                    <input className="mt-1 w-full border rounded-lg px-3 py-2 text-sm" value={form.district} onChange={(e) => setForm((f) => ({ ...f, district: e.target.value }))} /></div>
                </div>
                <button type="submit" className="w-full bg-[#000080] text-white font-semibold py-2 rounded-lg text-sm">{modal === 'create' ? 'Create' : 'Save'}</button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  )
}