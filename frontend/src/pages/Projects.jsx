import { useMemo, useState } from 'react'
import { Search, Plus, Pencil, Trash2, ClipboardList, X } from 'lucide-react'

const INITIAL = [
  { id: 'LA-RJ-2023-0123', name: 'Airport Project - Jaipur', type: 'Airport', state: 'Rajasthan', district: 'Jaipur', stage: 'Award', score: 69.8, risk: 'High', delayed: true, families: 210, area: 320, progress: 40 },
  { id: 'LA-BR-2020-0048', name: 'Railway Project - Patna', type: 'Railway', state: 'Bihar', district: 'Patna', stage: 'Possession', score: 58.2, risk: 'High', delayed: true, families: 320, area: 185, progress: 55 },
  { id: 'LA-WB-2020-0036', name: 'Highway Project - Howrah', type: 'Highway', state: 'West Bengal', district: 'Howrah', stage: 'Possession', score: 56.8, risk: 'High', delayed: true, families: 185, area: 145, progress: 48 },
  { id: 'LA-MP-2021-0089', name: 'Power Plant - Singrauli', type: 'Power Plant', state: 'Madhya Pradesh', district: 'Singrauli', stage: 'Award', score: 61.4, risk: 'High', delayed: true, families: 450, area: 510, progress: 35 },
  { id: 'LA-UP-2022-0156', name: 'Industrial Corridor - Noida', type: 'Industrial Corridor', state: 'Uttar Pradesh', district: 'Gautam Buddha Nagar', stage: 'Declaration', score: 54.1, risk: 'High', delayed: true, families: 280, area: 890, progress: 60 },
  { id: 'LA-MH-2023-0201', name: 'Smart City - Pune Ring', type: 'Smart City', state: 'Maharashtra', district: 'Pune', stage: 'SIA', score: 28.4, risk: 'Low', delayed: false, families: 90, area: 120, progress: 70 },
  { id: 'LA-KA-2022-0088', name: 'Metro - Bengaluru Phase 3', type: 'Urban Metro', state: 'Karnataka', district: 'Bengaluru', stage: 'Survey', score: 41.2, risk: 'Medium', delayed: false, families: 150, area: 65, progress: 52 },
]

const STAGES = ['SIA', 'Notification', 'Survey', 'Declaration', 'Award', 'Possession', 'RR', 'Completed']

function RiskBadge({ risk }) {
  const cls =
    risk === 'High'
      ? 'bg-red-50 text-red-700'
      : risk === 'Medium'
        ? 'bg-amber-50 text-amber-700'
        : 'bg-emerald-50 text-emerald-700'
  return <span className={`text-xs font-semibold px-2 py-0.5 rounded ${cls}`}>{risk}</span>
}

const emptyForm = {
  name: '',
  type: 'Highway',
  state: '',
  district: '',
  stage: 'SIA',
  families: 100,
  area: 50,
  progress: 10,
}

export default function Projects() {
  const role = localStorage.getItem('role') || 'field_officer'
  const canCreate = role === 'admin' || role === 'project_officer'
  const canEditFull = role === 'admin' || role === 'project_officer'
  const canDelete = role === 'admin'
  const canUpdateProgress = true

  const [projects, setProjects] = useState(INITIAL)
  const [q, setQ] = useState('')
  const [riskFilter, setRiskFilter] = useState('All')
  const [modal, setModal] = useState(null)
  const [active, setActive] = useState(null)
  const [form, setForm] = useState(emptyForm)

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchQ =
        !q ||
        p.id.toLowerCase().includes(q.toLowerCase()) ||
        p.name.toLowerCase().includes(q.toLowerCase()) ||
        p.state.toLowerCase().includes(q.toLowerCase())
      const matchR = riskFilter === 'All' || p.risk === riskFilter
      return matchQ && matchR
    })
  }, [projects, q, riskFilter])

  const openCreate = () => {
    setForm(emptyForm)
    setActive(null)
    setModal('create')
  }

  const openEdit = (p) => {
    setActive(p)
    setForm({
      name: p.name,
      type: p.type,
      state: p.state,
      district: p.district,
      stage: p.stage,
      families: p.families,
      area: p.area,
      progress: p.progress ?? 0,
    })
    setModal('edit')
  }

  const openProgress = (p) => {
    setActive(p)
    setForm({ ...emptyForm, stage: p.stage, progress: p.progress ?? 0 })
    setModal('progress')
  }

  const handleDelete = (p) => {
    if (!canDelete) return
    if (!window.confirm(`Delete project ${p.id}? This cannot be undone.`)) return
    setProjects((list) => list.filter((x) => x.id !== p.id))
  }

  const saveCreate = (e) => {
    e.preventDefault()
    const id = `LA-NEW-${Date.now().toString().slice(-6)}`
    setProjects((list) => [
      {
        id,
        name: form.name,
        type: form.type,
        state: form.state,
        district: form.district,
        stage: form.stage,
        score: 35,
        risk: 'Medium',
        delayed: false,
        families: Number(form.families),
        area: Number(form.area),
        progress: Number(form.progress),
      },
      ...list,
    ])
    setModal(null)
  }

  const saveEdit = (e) => {
    e.preventDefault()
    setProjects((list) =>
      list.map((p) =>
        p.id === active.id
          ? {
              ...p,
              name: form.name,
              type: form.type,
              state: form.state,
              district: form.district,
              stage: form.stage,
              families: Number(form.families),
              area: Number(form.area),
              progress: Number(form.progress),
            }
          : p
      )
    )
    setModal(null)
  }

  const saveProgress = (e) => {
    e.preventDefault()
    setProjects((list) =>
      list.map((p) =>
        p.id === active.id
          ? { ...p, stage: form.stage, progress: Number(form.progress) }
          : p
      )
    )
    setModal(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Portfolio</p>
          <h1 className="text-xl font-bold text-slate-800 mt-1">Projects</h1>
          <p className="text-sm text-slate-500 mt-1">
            {canCreate
              ? 'View, create and manage land acquisition projects.'
              : 'View projects and submit stage / progress updates.'}
          </p>
        </div>
        {canCreate && (
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-1.5 text-xs font-semibold bg-indigo-600 text-white px-3 py-2 rounded-lg hover:bg-indigo-500"
          >
            <Plus size={14} />
            Create Project
          </button>
        )}
      </div>

      <div className="text-[11px] text-slate-500 bg-white border border-slate-200 rounded-lg px-3 py-2">
        Your role: <b className="text-slate-700">{role.replace('_', ' ')}</b>
        {' · '}View ✅
        {canCreate ? ' · Create ✅' : ' · Create ❌'}
        {canEditFull ? ' · Edit ✅' : ' · Edit ❌'}
        {canDelete ? ' · Delete ✅' : ' · Delete ❌'}
        {' · Progress update ✅'}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search ID, name, state…"
            className="w-full border border-slate-200 rounded-lg pl-9 pr-3 py-2 text-sm"
          />
        </div>
        <select
          value={riskFilter}
          onChange={(e) => setRiskFilter(e.target.value)}
          className="border border-slate-200 rounded-lg px-3 py-2 text-sm bg-white"
        >
          <option>All</option>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-x-auto">
        <table className="w-full text-sm min-w-[1000px]">
          <thead>
            <tr className="border-b border-slate-200 text-left text-[11px] text-slate-500 uppercase">
              <th className="px-4 py-3 font-semibold">ID</th>
              <th className="px-4 py-3 font-semibold">Name</th>
              <th className="px-4 py-3 font-semibold">State</th>
              <th className="px-4 py-3 font-semibold">Stage</th>
              <th className="px-4 py-3 font-semibold">Risk</th>
              <th className="px-4 py-3 font-semibold">Progress</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-4 py-10 text-center text-slate-400">
                  No projects match.
                </td>
              </tr>
            ) : (
              filtered.map((p) => (
                <tr key={p.id} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="px-4 py-2.5 font-medium text-slate-700 whitespace-nowrap">{p.id}</td>
                  <td className="px-4 py-2.5 text-slate-700">{p.name}</td>
                  <td className="px-4 py-2.5 text-slate-600">{p.state}</td>
                  <td className="px-4 py-2.5">
                    <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded">{p.stage}</span>
                  </td>
                  <td className="px-4 py-2.5">
                    <RiskBadge risk={p.risk} />
                  </td>
                  <td className="px-4 py-2.5 text-slate-600">{p.progress ?? 0}%</td>
                  <td className="px-4 py-2.5">
                    {p.delayed ? (
                      <span className="text-xs font-medium text-red-600 bg-red-50 px-2 py-0.5 rounded">Delayed</span>
                    ) : (
                      <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">On Track</span>
                    )}
                  </td>
                  <td className="px-4 py-2.5">
                    <div className="flex flex-wrap gap-1">
                      {canEditFull && (
                        <button
                          type="button"
                          onClick={() => openEdit(p)}
                          className="inline-flex items-center gap-1 text-[11px] font-medium text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-2 py-1 rounded"
                        >
                          <Pencil size={12} /> Edit
                        </button>
                      )}
                      {canUpdateProgress && (
                        <button
                          type="button"
                          onClick={() => openProgress(p)}
                          className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-700 bg-amber-50 hover:bg-amber-100 px-2 py-1 rounded"
                        >
                          <ClipboardList size={12} /> Progress
                        </button>
                      )}
                      {canDelete && (
                        <button
                          type="button"
                          onClick={() => handleDelete(p)}
                          className="inline-flex items-center gap-1 text-[11px] font-medium text-red-600 bg-red-50 hover:bg-red-100 px-2 py-1 rounded"
                        >
                          <Trash2 size={12} /> Delete
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xl w-full max-w-lg p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-slate-800">
                {modal === 'create' && 'Create Project'}
                {modal === 'edit' && `Edit · ${active?.id}`}
                {modal === 'progress' && `Update Progress · ${active?.id}`}
              </h2>
              <button type="button" onClick={() => setModal(null)} className="text-slate-400 hover:text-slate-600">
                <X size={18} />
              </button>
            </div>

            {modal === 'progress' ? (
              <form onSubmit={saveProgress} className="space-y-3">
                <div>
                  <label className="text-xs text-slate-500">Stage</label>
                  <select
                    className="mt-1 w-full border rounded-lg px-3 py-2 text-sm"
                    value={form.stage}
                    onChange={(e) => setForm({ ...form, stage: e.target.value })}
                  >
                    {STAGES.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-slate-500">Progress %</label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    className="mt-1 w-full border rounded-lg px-3 py-2 text-sm"
                    value={form.progress}
                    onChange={(e) => setForm({ ...form, progress: e.target.value })}
                  />
                </div>
                <button type="submit" className="w-full bg-amber-600 text-white font-semibold py-2.5 rounded-lg text-sm">
                  Save progress
                </button>
              </form>
            ) : (
              <form onSubmit={modal === 'create' ? saveCreate : saveEdit} className="space-y-3">
                <div>
                  <label className="text-xs text-slate-500">Project name</label>
                  <input
                    className="mt-1 w-full border rounded-lg px-3 py-2 text-sm"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-slate-500">Type</label>
                    <input
                      className="mt-1 w-full border rounded-lg px-3 py-2 text-sm"
                      value={form.type}
                      onChange={(e) => setForm({ ...form, type: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-500">Stage</label>
                    <select
                      className="mt-1 w-full border rounded-lg px-3 py-2 text-sm"
                      value={form.stage}
                      onChange={(e) => setForm({ ...form, stage: e.target.value })}
                    >
                      {STAGES.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-slate-500">State</label>
                    <input
                      className="mt-1 w-full border rounded-lg px-3 py-2 text-sm"
                      value={form.state}
                      onChange={(e) => setForm({ ...form, state: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-500">District</label>
                    <input
                      className="mt-1 w-full border rounded-lg px-3 py-2 text-sm"
                      value={form.district}
                      onChange={(e) => setForm({ ...form, district: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="text-xs text-slate-500">Families</label>
                    <input
                      type="number"
                      className="mt-1 w-full border rounded-lg px-3 py-2 text-sm"
                      value={form.families}
                      onChange={(e) => setForm({ ...form, families: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-500">Area (Ha)</label>
                    <input
                      type="number"
                      className="mt-1 w-full border rounded-lg px-3 py-2 text-sm"
                      value={form.area}
                      onChange={(e) => setForm({ ...form, area: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-500">Progress %</label>
                    <input
                      type="number"
                      className="mt-1 w-full border rounded-lg px-3 py-2 text-sm"
                      value={form.progress}
                      onChange={(e) => setForm({ ...form, progress: e.target.value })}
                    />
                  </div>
                </div>
                <button type="submit" className="w-full bg-indigo-600 text-white font-semibold py-2.5 rounded-lg text-sm">
                  {modal === 'create' ? 'Create' : 'Save changes'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  )
}