import { Link, useParams, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import {
  ArrowLeft, AlertTriangle, FileText, MapPin, Users, Ruler,
  Brain, ClipboardList, Pencil, Trash2, Shield,
} from 'lucide-react'

const FALLBACK = [
  { id: 'LA-RJ-2023-0123', name: 'Airport Project - Jaipur', type: 'Airport', state: 'Rajasthan', district: 'Jaipur', stage: 'Award', score: 69.8, risk: 'High', delayed: true, families: 210, area: 320, progress: 40, legal: 3, court: 1, compensation: 42 },
  { id: 'LA-BR-2020-0048', name: 'Railway Project - Patna', type: 'Railway', state: 'Bihar', district: 'Patna', stage: 'Possession', score: 58.2, risk: 'High', delayed: true, families: 320, area: 180, progress: 55, legal: 2, court: 2, compensation: 55 },
  { id: 'LA-WB-2020-0036', name: 'Highway Project - Howrah', type: 'Highway', state: 'West Bengal', district: 'Howrah', stage: 'Possession', score: 56.8, risk: 'High', delayed: true, families: 185, area: 95, progress: 48, legal: 2, court: 1, compensation: 48 },
  { id: 'LA-MP-2021-0089', name: 'Power Plant - Singrauli', type: 'Power', state: 'Madhya Pradesh', district: 'Singrauli', stage: 'Award', score: 61.4, risk: 'High', delayed: true, families: 450, area: 410, progress: 35, legal: 4, court: 2, compensation: 35 },
  { id: 'LA-UP-2022-0156', name: 'Industrial Corridor - Noida', type: 'Industrial', state: 'Uttar Pradesh', district: 'Gautam Buddha Nagar', stage: 'Declaration', score: 54.1, risk: 'High', delayed: true, families: 280, area: 220, progress: 60, legal: 1, court: 1, compensation: 60 },
  { id: 'LA-MH-2023-0201', name: 'Smart City - Pune Ring', type: 'Urban', state: 'Maharashtra', district: 'Pune', stage: 'SIA', score: 28.0, risk: 'Low', delayed: false, families: 90, area: 60, progress: 70, legal: 0, court: 0, compensation: 80 },
  { id: 'LA-KA-2022-0088', name: 'Metro - Bengaluru Phase 3', type: 'Metro', state: 'Karnataka', district: 'Bengaluru', stage: 'Survey', score: 41.0, risk: 'Medium', delayed: false, families: 150, area: 40, progress: 52, legal: 1, court: 0, compensation: 65 },
]

const STAGE_ORDER = ['Notification', 'Survey', 'SIA', 'Declaration', 'Award', 'Possession', 'R&R']
const STAGES = ['SIA', 'Notification', 'Survey', 'Declaration', 'Award', 'Possession', 'RR', 'Completed']

function loadProject(id) {
  if (!id) return null
  try {
    const raw = localStorage.getItem('la_projects_override')
    if (raw) {
      const found = JSON.parse(raw).find((p) => String(p.id) === String(id))
      if (found) return { ...found }
    }
  } catch (_) {}
  const hit = FALLBACK.find((p) => String(p.id) === String(id))
  if (hit) return { ...hit }
  return {
    id,
    name: `Project ${id}`,
    type: 'Infrastructure',
    state: '—',
    district: '—',
    stage: 'Survey',
    score: 45,
    risk: 'Medium',
    delayed: false,
    families: 100,
    area: 50,
    progress: 30,
    legal: 0,
    court: 0,
    compensation: 50,
    synthetic: true,
  }
}

function saveProjectPatch(id, patch) {
  try {
    const raw = localStorage.getItem('la_projects_override')
    let list = raw ? JSON.parse(raw) : [...FALLBACK]
    const idx = list.findIndex((p) => String(p.id) === String(id))
    if (idx >= 0) list[idx] = { ...list[idx], ...patch }
    else list = [{ id, ...patch }, ...list]
    localStorage.setItem('la_projects_override', JSON.stringify(list))
  } catch (_) {}
}

function RiskBadge({ risk }) {
  const cls =
    risk === 'High'
      ? 'bg-red-50 text-red-700 border-red-100'
      : risk === 'Medium'
        ? 'bg-amber-50 text-amber-700 border-amber-100'
        : 'bg-emerald-50 text-emerald-700 border-emerald-100'
  return (
    <span className={`text-xs font-semibold px-2.5 py-1 rounded border ${cls}`}>{risk} risk</span>
  )
}

export default function ProjectDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const role = localStorage.getItem('role') || 'field_officer'
  const [project, setProject] = useState(() => loadProject(id))
  const [progress, setProgress] = useState(project?.progress ?? 0)
  const [stage, setStage] = useState(project?.stage || 'Survey')
  const [note, setNote] = useState('')
  const [msg, setMsg] = useState('')

  if (!project) {
    return (
      <div className="space-y-4">
        <button type="button" onClick={() => navigate('/projects')} className="text-sm text-[#000080] font-semibold">
          ← Back
        </button>
        <div className="bg-white border rounded-lg p-8 text-center text-slate-500">Project not found</div>
      </div>
    )
  }

  const stageIdx = Math.max(0, STAGE_ORDER.indexOf(project.stage))
  const isAdmin = role === 'admin'
  const isOfficer = role === 'project_officer'
  const isField = role === 'field_officer'

  const headerColor = isAdmin ? 'bg-[#000080]' : isOfficer ? 'bg-emerald-800' : 'bg-amber-700'
  const roleLine = isAdmin
    ? 'Administrator case file — full controls'
    : isOfficer
      ? 'Project Officer case file — prediction & edit'
      : 'Field Officer case file — progress update only'

  const submitFieldProgress = (e) => {
    e.preventDefault()
    const patch = {
      progress: Number(progress) || 0,
      stage,
      delayed: Number(progress) < 50 && project.risk === 'High',
    }
    saveProjectPatch(project.id, patch)
    setProject((p) => ({ ...p, ...patch }))
    setMsg(`Progress saved${note ? ` · Note: ${note}` : ''}`)
  }

  const removeProject = () => {
    if (!isAdmin) return
    if (!window.confirm(`Delete ${project.id}?`)) return
    try {
      const raw = localStorage.getItem('la_projects_override')
      const list = raw ? JSON.parse(raw) : []
      localStorage.setItem(
        'la_projects_override',
        JSON.stringify(list.filter((p) => String(p.id) !== String(project.id)))
      )
    } catch (_) {}
    navigate('/projects', { replace: true })
  }

  return (
    <div className="space-y-5 max-w-4xl">
      <div className="flex flex-wrap items-center gap-3">
        <Link to="/projects" className="inline-flex items-center gap-1 text-sm font-semibold text-[#000080] hover:underline">
          <ArrowLeft size={16} /> Projects
        </Link>
        <span className="text-slate-300">/</span>
        <span className="text-sm text-slate-600 font-mono">{project.id}</span>
      </div>

      {msg && (
        <div className="text-sm text-emerald-800 bg-emerald-50 border border-emerald-100 rounded-lg px-3 py-2">{msg}</div>
      )}

      <div className={`rounded-lg px-4 py-2 text-white text-xs font-semibold flex items-center gap-2 ${headerColor}`}>
        <Shield size={14} />
        {roleLine}
      </div>

      <div className="bg-white border border-slate-200 rounded-lg shadow-sm overflow-hidden">
        <div className={`${headerColor} text-white px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3`}>
          <div>
            <p className="text-[11px] text-white/70 uppercase tracking-wide">Case file</p>
            <h1 className="text-lg font-bold mt-0.5">{project.name}</h1>
            <p className="text-xs text-white/80 mt-1">
              {project.type} · {project.district}, {project.state}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <RiskBadge risk={project.risk} />
            <span className="text-sm font-bold bg-white/15 px-3 py-1 rounded">Score {project.score}</span>
          </div>
        </div>

        <div className="p-5 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="p-3 rounded-lg bg-slate-50 border">
            <p className="text-[11px] text-slate-400 font-semibold uppercase flex items-center gap-1">
              <MapPin size={12} /> Location
            </p>
            <p className="text-sm font-medium mt-1">{project.district}, {project.state}</p>
          </div>
          <div className="p-3 rounded-lg bg-slate-50 border">
            <p className="text-[11px] text-slate-400 font-semibold uppercase flex items-center gap-1">
              <FileText size={12} /> Stage
            </p>
            <p className="text-sm font-medium mt-1">{project.stage}</p>
          </div>
          <div className="p-3 rounded-lg bg-slate-50 border">
            <p className="text-[11px] text-slate-400 font-semibold uppercase flex items-center gap-1">
              <Users size={12} /> Families
            </p>
            <p className="text-sm font-medium mt-1">{project.families}</p>
          </div>
          <div className="p-3 rounded-lg bg-slate-50 border">
            <p className="text-[11px] text-slate-400 font-semibold uppercase flex items-center gap-1">
              <Ruler size={12} /> Area (ha)
            </p>
            <p className="text-sm font-medium mt-1">{project.area}</p>
          </div>
        </div>

        <div className="px-5 pb-5">
          <p className="text-xs font-semibold text-slate-500 mb-2">Pipeline</p>
          <div className="flex flex-wrap gap-1.5">
            {STAGE_ORDER.map((s, i) => (
              <span
                key={s}
                className={`text-[11px] px-2 py-1 rounded border ${
                  i <= stageIdx ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-500 border-slate-200'
                }`}
              >
                {s}
              </span>
            ))}
          </div>
          <div className="mt-4">
            <div className="flex justify-between text-xs text-slate-500 mb-1">
              <span>Progress</span>
              <span>{project.progress}%</span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full"
                style={{ width: `${Math.min(100, Number(project.progress) || 0)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <div className="bg-white border rounded-lg p-4 shadow-sm">
          <p className="text-sm font-semibold flex items-center gap-2 mb-3">
            <AlertTriangle size={16} className="text-amber-600" /> Risk snapshot
          </p>
          <ul className="space-y-2 text-sm text-slate-600">
            {project.risk === 'High' && (
              <>
                <li>• High delay probability — priority intervention</li>
                <li>• Check legal / compensation lag</li>
              </>
            )}
            {project.risk === 'Medium' && (
              <>
                <li>• Monitor documentation & approvals</li>
                <li>• Moderate historical delay risk</li>
              </>
            )}
            {project.risk === 'Low' && (
              <>
                <li>• Within expected band</li>
                <li>• Routine monitoring</li>
              </>
            )}
          </ul>
          {(isAdmin || isOfficer) && (
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div className="bg-slate-50 rounded-lg p-2 border">
                <p className="text-[10px] text-slate-400 uppercase">Legal</p>
                <p className="text-sm font-bold">{project.legal ?? 0}</p>
              </div>
              <div className="bg-slate-50 rounded-lg p-2 border">
                <p className="text-[10px] text-slate-400 uppercase">Court</p>
                <p className="text-sm font-bold">{project.court ?? 0}</p>
              </div>
              <div className="bg-slate-50 rounded-lg p-2 border">
                <p className="text-[10px] text-slate-400 uppercase">Comp %</p>
                <p className="text-sm font-bold">{project.compensation ?? '—'}</p>
              </div>
            </div>
          )}
          {isField && (
            <p className="mt-3 text-xs text-amber-800 bg-amber-50 border border-amber-100 rounded-lg px-3 py-2">
              Field view: update stage & progress on the right. Legal metrics are for Admin / Officer.
            </p>
          )}
        </div>

        <div className="bg-white border rounded-lg p-4 shadow-sm space-y-3">
          {isAdmin && (
            <>
              <p className="text-sm font-semibold text-slate-800">Admin actions</p>
              <Link to="/prediction" className="flex items-center justify-center gap-2 text-sm font-semibold bg-[#000080] text-white px-3 py-2.5 rounded-lg">
                <Brain size={16} /> Run AI prediction
              </Link>
              <Link to="/projects" className="flex items-center justify-center gap-2 text-sm font-semibold border border-indigo-200 bg-indigo-50 text-indigo-800 px-3 py-2.5 rounded-lg">
                <Pencil size={16} /> Edit from Projects table
              </Link>
              <Link to="/users" className="flex items-center justify-center gap-2 text-sm font-semibold border px-3 py-2.5 rounded-lg">
                Manage users
              </Link>
              <button type="button" onClick={removeProject} className="w-full flex items-center justify-center gap-2 text-sm font-semibold border border-red-200 bg-red-50 text-red-700 px-3 py-2.5 rounded-lg">
                <Trash2 size={16} /> Delete this project
              </button>
            </>
          )}

          {isOfficer && (
            <>
              <p className="text-sm font-semibold text-emerald-900">Officer actions</p>
              <Link to="/prediction" className="flex items-center justify-center gap-2 text-sm font-semibold bg-emerald-700 text-white px-3 py-2.5 rounded-lg">
                <Brain size={16} /> Run AI prediction for this case
              </Link>
              <Link to="/recommendations" className="flex items-center justify-center gap-2 text-sm font-semibold border border-emerald-200 bg-emerald-50 text-emerald-900 px-3 py-2.5 rounded-lg">
                Open recommendations
              </Link>
              <Link to="/gis" className="flex items-center justify-center gap-2 text-sm font-semibold border px-3 py-2.5 rounded-lg">
                GIS risk map
              </Link>
              <Link to="/projects" className="flex items-center justify-center gap-2 text-sm font-semibold border px-3 py-2.5 rounded-lg">
                <Pencil size={16} /> Edit project in list
              </Link>
              <p className="text-[11px] text-slate-500">Delete only available to Administrator.</p>
            </>
          )}

          {isField && (
            <>
              <p className="text-sm font-semibold text-amber-900 flex items-center gap-2">
                <ClipboardList size={16} /> Field progress update
              </p>
              <form onSubmit={submitFieldProgress} className="space-y-3">
                <div>
                  <label className="text-xs text-slate-500">Current stage</label>
                  <select className="mt-1 w-full border rounded-lg px-3 py-2 text-sm" value={stage} onChange={(e) => setStage(e.target.value)}>
                    {STAGES.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-slate-500">Progress %</label>
                  <input type="number" min={0} max={100} className="mt-1 w-full border rounded-lg px-3 py-2 text-sm" value={progress} onChange={(e) => setProgress(e.target.value)} />
                </div>
                <div>
                  <label className="text-xs text-slate-500">Field note (optional)</label>
                  <textarea className="mt-1 w-full border rounded-lg px-3 py-2 text-sm" rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Site visit remark…" />
                </div>
                <button type="submit" className="w-full bg-amber-600 text-white font-semibold py-2.5 rounded-lg text-sm">
                  Submit field update
                </button>
              </form>
              <p className="text-[11px] text-slate-500">
                No delete / no ML training. AI prediction is for Admin & Project Officer.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}