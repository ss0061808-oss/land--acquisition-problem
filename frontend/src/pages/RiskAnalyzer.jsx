import { useState } from 'react'
import { predictRisk } from '../services/api'
import {
  Brain,
  Download,
  RotateCcw,
  AlertTriangle,
  CheckCircle,
  Info,
} from 'lucide-react'

const STAGES = [
  'SIA',
  'Preliminary_Notification',
  'Objections',
  'Declaration',
  'Award',
  'Possession',
  'RR',
]

const TYPES = [
  'Highway',
  'Railway',
  'Industrial Corridor',
  'Power Plant',
  'Irrigation',
  'Urban Metro',
  'Airport',
  'Port',
  'Smart City',
  'Defense',
]

const STATES = [
  'UP', 'MH', 'RJ', 'KA', 'TN', 'GJ', 'MP', 'WB', 'BR', 'AP', 'TS', 'OD', 'PB', 'HR', 'KL',
]

const initialForm = {
  project_id: 'LA-UP-2024-0100',
  project_type: 'Highway',
  current_stage: 'Award',
  state_code: 'UP',
  land_area_hectares: 145,
  num_affected_families: 185,
  num_landowners: 140,
  estimated_cost_cr: 310,
  days_in_current_stage: 130,
  days_since_preliminary_notif: 340,
  compensation_disbursed_pct: 48,
  documentation_completeness_pct: 75,
  legal_disputes_count: 2,
  ownership_conflicts_count: 2,
  pending_approvals_count: 3,
  court_cases_active: 1,
  public_objections_count: 5,
  interdept_coordination_score: 5.2,
  stakeholder_responsiveness: 5.5,
  fund_availability_score: 6.2,
  land_record_quality_score: 5.0,
  rr_progress_pct: 18,
  historical_delay_rate_district: 0.34,
}

export default function RiskAnalyzer() {
  const [form, setForm] = useState(initialForm)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const resetForm = () => {
    setForm(initialForm)
    setResult(null)
  }

      const runPrediction = async () => {
    setLoading(true)
    setResult(null)
    try {
      // Frontend form → Backend ML fields
      const payload = {
        land_area_ha: Number(form.land_area_hectares) || 100,
        affected_families: Number(form.num_affected_families) || 100,
        compensation_pct: Number(form.compensation_disbursed_pct) || 50,
        legal_disputes: Number(form.legal_disputes_count) || 0,
        approval_days: Number(form.days_in_current_stage) || 100,
        possession_pct: Number(form.documentation_completeness_pct) || 50,
        rr_progress: Number(form.rr_progress_pct) || 20,
        stakeholder_score: Number(form.stakeholder_responsiveness) || 5,
        historical_delay_rate: Number(form.historical_delay_rate_district) || 0.3,
      }

      const data = await predictRisk(payload)

      const factors = (data.feature_importance || data.factors || []).map((f) =>
        typeof f === 'string'
          ? f
          : `${f.label || f.feature || 'Factor'}: ${f.importance ?? f.value ?? ''}`
      )

      setResult({
        delay_probability: data.delay_probability ?? data.risk_score,
        risk_score: data.risk_score,
        risk_category: data.risk_category,
        estimated_delay_days: data.estimated_delay_days,
        factors: factors.length
          ? factors
          : ['Model returned risk score based on input features.'],
        recommendations: data.recommendations || [],
      })
    } catch (err) {
      console.error(err)
      alert(err.message || 'Backend not reachable. Is server running on port 8000?')
    } finally {
      setLoading(false)
    }
  }
  
  const downloadReport = () => {
    if (!result) return
    const lines = [
      '='.repeat(70),
      'LAND ACQUISITION DELAY RISK ASSESSMENT REPORT',
      'AI-Powered Predictive Analytics System',
      '='.repeat(70),
      '',
      `Generated On     : ${new Date().toLocaleString()}`,
      `Project ID       : ${form.project_id}`,
      `Project Type     : ${form.project_type}`,
      `Current Stage    : ${form.current_stage}`,
      `State            : ${form.state_code}`,
      '',
      '-'.repeat(70),
      'PREDICTION RESULTS',
      '-'.repeat(70),
      `Delay Probability : ${result.delay_probability.toFixed(1)}%`,
      `Risk Score        : ${result.risk_score} / 100`,
      `Risk Category     : ${result.risk_category}`,
      '',
      '-'.repeat(70),
      'KEY RISK FACTORS',
      '-'.repeat(70),
      ...result.factors.map((item, i) => `${i + 1}. ${item}`),
      '',
      '-'.repeat(70),
      'RECOMMENDED ACTIONS',
      '-'.repeat(70),
      ...result.recommendations.map((item, i) => `${i + 1}. ${item}`),
      '',
      '='.repeat(70),
      'End of Report',
    ]
    const blob = new Blob([lines.join('\n')], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `Risk_Report_${form.project_id}_${new Date().toISOString().slice(0, 10)}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const riskClass = {
    High: 'text-red-600',
    Medium: 'text-amber-600',
    Low: 'text-emerald-600',
  }

  const riskBg = {
    High: 'bg-red-50 border-red-200',
    Medium: 'bg-amber-50 border-amber-200',
    Low: 'bg-emerald-50 border-emerald-200',
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">AI Prediction</p>
        <h1 className="text-xl font-bold text-slate-800 mt-1">Project Risk Analyzer</h1>
        <p className="text-sm text-slate-500 mt-1">
          Analyze land acquisition project parameters and estimate delay risk with actionable recommendations.
        </p>
      </div>

      <div className="flex gap-3 items-start bg-blue-50 border border-blue-100 rounded-xl p-4">
        <Info size={19} className="text-blue-600 mt-0.5 shrink-0" />
        <div>
          <p className="text-sm font-semibold text-blue-800">Frontend Prediction Demo</p>
          <p className="text-xs text-blue-700 mt-1">
            Current prediction uses local frontend logic. The actual ML model can be connected later through the backend API.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <h3 className="text-sm font-semibold text-slate-700 mb-4">Project Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Field label="Project ID" value={form.project_id} onChange={(v) => update('project_id', v)} />
          <SelectField label="Project Type" value={form.project_type} options={TYPES} onChange={(v) => update('project_type', v)} />
          <SelectField label="Current Stage" value={form.current_stage} options={STAGES} onChange={(v) => update('current_stage', v)} />
          <SelectField label="State Code" value={form.state_code} options={STATES} onChange={(v) => update('state_code', v)} />
          <NumberField label="Land Area (Ha)" value={form.land_area_hectares} onChange={(v) => update('land_area_hectares', v)} />
          <NumberField label="Affected Families" value={form.num_affected_families} onChange={(v) => update('num_affected_families', v)} />
          <NumberField label="Landowners" value={form.num_landowners} onChange={(v) => update('num_landowners', v)} />
          <NumberField label="Estimated Cost (₹ Cr)" value={form.estimated_cost_cr} onChange={(v) => update('estimated_cost_cr', v)} />
        </div>

        <h3 className="text-sm font-semibold text-slate-700 mt-7 mb-4">Timeline & Documentation</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <NumberField label="Days in Current Stage" value={form.days_in_current_stage} onChange={(v) => update('days_in_current_stage', v)} />
          <NumberField label="Days Since Notification" value={form.days_since_preliminary_notif} onChange={(v) => update('days_since_preliminary_notif', v)} />
          <NumberField label="Compensation %" value={form.compensation_disbursed_pct} onChange={(v) => update('compensation_disbursed_pct', v)} />
          <NumberField label="Documentation %" value={form.documentation_completeness_pct} onChange={(v) => update('documentation_completeness_pct', v)} />
        </div>

        <h3 className="text-sm font-semibold text-slate-700 mt-7 mb-4">Legal & Administrative Indicators</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <NumberField label="Legal Disputes" value={form.legal_disputes_count} onChange={(v) => update('legal_disputes_count', v)} />
          <NumberField label="Ownership Conflicts" value={form.ownership_conflicts_count} onChange={(v) => update('ownership_conflicts_count', v)} />
          <NumberField label="Pending Approvals" value={form.pending_approvals_count} onChange={(v) => update('pending_approvals_count', v)} />
          <NumberField label="Active Court Cases" value={form.court_cases_active} onChange={(v) => update('court_cases_active', v)} />
          <NumberField label="Public Objections" value={form.public_objections_count} onChange={(v) => update('public_objections_count', v)} />
          <NumberField label="Coordination Score" value={form.interdept_coordination_score} step="0.1" onChange={(v) => update('interdept_coordination_score', v)} />
          <NumberField label="Stakeholder Response" value={form.stakeholder_responsiveness} step="0.1" onChange={(v) => update('stakeholder_responsiveness', v)} />
          <NumberField label="Fund Availability" value={form.fund_availability_score} step="0.1" onChange={(v) => update('fund_availability_score', v)} />
          <NumberField label="Land Record Quality" value={form.land_record_quality_score} step="0.1" onChange={(v) => update('land_record_quality_score', v)} />
          <NumberField label="R&R Progress %" value={form.rr_progress_pct} onChange={(v) => update('rr_progress_pct', v)} />
        </div>

        <h3 className="text-sm font-semibold text-slate-700 mt-7 mb-4">Historical Performance</h3>
        <div className="max-w-xs">
          <NumberField
            label="Historical District Delay Rate"
            value={form.historical_delay_rate_district}
            step="0.01"
            onChange={(v) => update('historical_delay_rate_district', v)}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-7">
          <button
            onClick={runPrediction}
            disabled={loading}
            className="flex items-center justify-center gap-2 bg-brand hover:bg-brand-light text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-60"
          >
            <Brain size={18} />
            {loading ? 'Analyzing Risk...' : 'Run Prediction'}
          </button>
          <button
            onClick={resetForm}
            className="flex items-center justify-center gap-2 border border-slate-300 text-slate-600 hover:bg-slate-100 font-semibold py-3 rounded-lg transition-colors"
          >
            <RotateCcw size={17} />
            Reset Form
          </button>
        </div>
      </div>

      {result && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-800">Prediction Result</h2>
              <p className="text-xs text-slate-500 mt-1">Project: {form.project_id}</p>
            </div>
            <div className="flex items-center gap-2 text-xs text-emerald-600">
              <CheckCircle size={16} />
              Analysis Complete
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-5 rounded-xl bg-slate-50 border border-slate-100">
              <p className="text-xs text-slate-500 font-medium">Delay Probability</p>
              <p className="text-3xl font-bold text-slate-800 mt-2">{result.delay_probability.toFixed(1)}%</p>
              <div className="w-full h-2 bg-slate-200 rounded-full mt-3">
                <div className="h-2 rounded-full bg-slate-600" style={{ width: `${result.delay_probability}%` }} />
              </div>
            </div>
            <div className="text-center p-5 rounded-xl bg-slate-50 border border-slate-100">
              <p className="text-xs text-slate-500 font-medium">Risk Score</p>
              <p className="text-3xl font-bold text-slate-800 mt-2">
                {result.risk_score}
                <span className="text-sm font-normal text-slate-400">/100</span>
              </p>
            </div>
            <div className={`text-center p-5 rounded-xl border ${riskBg[result.risk_category]}`}>
              <p className="text-xs text-slate-500 font-medium">Risk Category</p>
              <p className={`text-3xl font-bold mt-2 ${riskClass[result.risk_category]}`}>
                {result.risk_category}
              </p>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle size={18} className="text-red-500" />
              <h3 className="text-sm font-semibold text-slate-700">Key Risk Factors</h3>
            </div>
            <div className="space-y-2">
              {result.factors.map((factor, index) => (
                <div key={index} className="flex gap-3 p-3 rounded-lg bg-red-50 border border-red-100 text-sm text-slate-700">
                  <span className="font-semibold text-red-600">{index + 1}.</span>
                  <span>{factor}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-700 mb-3">Recommended Actions</h3>
            <div className="space-y-2">
              {result.recommendations.map((recommendation, index) => (
                <div key={index} className="flex gap-3 p-3 rounded-lg bg-blue-50 border border-blue-100 text-sm text-slate-700">
                  <span className="font-semibold text-brand">{index + 1}.</span>
                  <span>{recommendation}</span>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={downloadReport}
            className="flex items-center justify-center gap-2 w-full border-2 border-brand text-brand hover:bg-brand hover:text-white font-semibold py-3 rounded-lg transition-colors"
          >
            <Download size={18} />
            Download Risk Report
          </button>
        </div>
      )}
    </div>
  )
}

function Field({ label, value, onChange }) {
  return (
    <div>
      <label className="text-xs font-medium text-slate-500">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  )
}

function NumberField({ label, value, onChange, step = '1' }) {
  return (
    <div>
      <label className="text-xs font-medium text-slate-500">{label}</label>
      <input
        type="number"
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-1 w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  )
}

function SelectField({ label, value, options, onChange }) {
  return (
    <div>
      <label className="text-xs font-medium text-slate-500">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full border border-slate-200 rounded-lg px-3 py-2 text-sm bg-white outline-none focus:ring-2 focus:ring-blue-500"
      >
        {options.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
    </div>
  )
}
