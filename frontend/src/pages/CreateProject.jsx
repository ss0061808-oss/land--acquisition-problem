import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createProject } from '../services/api'

const STAGES = [
  'Notification', 'Survey', 'Compensation', 'Possession', 'R&R', 'Completed',
]
const TYPES = [
  'Highway', 'Railway', 'Industrial Corridor', 'Power Plant',
  'Irrigation', 'Airport', 'Port', 'Smart City', 'Defense',
]

const initial = {
  project_name: '',
  district: '',
  state: '',
  project_type: 'Highway',
  land_area_ha: 100,
  affected_families: 100,
  compensation_pct: 50,
  legal_disputes: 0,
  approval_days: 100,
  possession_pct: 50,
  rr_progress: 20,
  stakeholder_score: 5,
  historical_delay_rate: 0.3,
  current_stage: 'Compensation',
}

export default function CreateProject() {
  const navigate = useNavigate()
  const [form, setForm] = useState(initial)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setResult(null)
    setLoading(true)
    try {
      const payload = {
        ...form,
        land_area_ha: Number(form.land_area_ha),
        affected_families: Number(form.affected_families),
        compensation_pct: Number(form.compensation_pct),
        legal_disputes: Number(form.legal_disputes),
        approval_days: Number(form.approval_days),
        possession_pct: Number(form.possession_pct),
        rr_progress: Number(form.rr_progress),
        stakeholder_score: Number(form.stakeholder_score),
        historical_delay_rate: Number(form.historical_delay_rate),
      }
      const data = await createProject(payload)
      setResult(data)
    } catch (err) {
      setError(err.message || 'Failed to create project')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Data Entry</p>
        <h1 className="text-xl font-bold text-slate-800 mt-0.5">Create Project</h1>
        <p className="text-sm text-slate-500 mt-1">
          Form submit pe AI risk score automatic calculate hoga aur database me save hoga.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="text-xs font-semibold text-slate-600">Project Name *</label>
            <input
              required
              value={form.project_name}
              onChange={(e) => update('project_name', e.target.value)}
              className="mt-1 w-full border border-slate-200 rounded-lg px-3 py-2 text-sm"
              placeholder="e.g. Highway Project - Pune"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-600">District *</label>
            <input
              required
              value={form.district}
              onChange={(e) => update('district', e.target.value)}
              className="mt-1 w-full border border-slate-200 rounded-lg px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-600">State *</label>
            <input
              required
              value={form.state}
              onChange={(e) => update('state', e.target.value)}
              className="mt-1 w-full border border-slate-200 rounded-lg px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-600">Project Type</label>
            <select
              value={form.project_type}
              onChange={(e) => update('project_type', e.target.value)}
              className="mt-1 w-full border border-slate-200 rounded-lg px-3 py-2 text-sm"
            >
              {TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-600">Current Stage</label>
            <select
              value={form.current_stage}
              onChange={(e) => update('current_stage', e.target.value)}
              className="mt-1 w-full border border-slate-200 rounded-lg px-3 py-2 text-sm"
            >
              {STAGES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-600">Land Area (ha)</label>
            <input type="number" value={form.land_area_ha} onChange={(e) => update('land_area_ha', e.target.value)}
              className="mt-1 w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-600">Affected Families</label>
            <input type="number" value={form.affected_families} onChange={(e) => update('affected_families', e.target.value)}
              className="mt-1 w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-600">Compensation %</label>
            <input type="number" value={form.compensation_pct} onChange={(e) => update('compensation_pct', e.target.value)}
              className="mt-1 w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-600">Legal Disputes</label>
            <input type="number" value={form.legal_disputes} onChange={(e) => update('legal_disputes', e.target.value)}
              className="mt-1 w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-600">Approval Days</label>
            <input type="number" value={form.approval_days} onChange={(e) => update('approval_days', e.target.value)}
              className="mt-1 w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-600">Possession %</label>
            <input type="number" value={form.possession_pct} onChange={(e) => update('possession_pct', e.target.value)}
              className="mt-1 w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-600">R&R Progress %</label>
            <input type="number" value={form.rr_progress} onChange={(e) => update('rr_progress', e.target.value)}
              className="mt-1 w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-600">Stakeholder Score (1-10)</label>
            <input type="number" step="0.1" value={form.stakeholder_score} onChange={(e) => update('stakeholder_score', e.target.value)}
              className="mt-1 w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-600">Historical Delay Rate (0-1)</label>
            <input type="number" step="0.01" value={form.historical_delay_rate} onChange={(e) => update('historical_delay_rate', e.target.value)}
              className="mt-1 w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" />
          </div>
        </div>

        {error && (
          <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">{error}</p>
        )}

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={loading}
            className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-indigo-700 disabled:opacity-50"
          >
            {loading ? 'Saving + Predicting...' : 'Create Project'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/projects')}
            className="border border-slate-200 px-5 py-2.5 rounded-lg text-sm text-slate-600"
          >
            Back to Projects
          </button>
        </div>
      </form>

      {result && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 space-y-2">
          <h3 className="font-semibold text-emerald-800">Project Created Successfully</h3>
          <p className="text-sm text-slate-700">
            ID: <strong>{result.project_id || result.id}</strong>
          </p>
          <p className="text-sm text-slate-700">
            Risk Score: <strong>{result.risk_score}</strong> · Category:{' '}
            <strong>{result.risk_category}</strong>
          </p>
          <button
            type="button"
            onClick={() => navigate('/projects')}
            className="text-sm text-indigo-600 font-medium mt-2"
          >
            View in Projects list →
          </button>
        </div>
      )}
    </div>
  )
}