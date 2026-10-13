import { Cpu, Database, Activity } from 'lucide-react'

const METRICS = [
  { label: 'Model Type', value: 'XGBoost Classifier + Regressor' },
  { label: 'Version', value: 'v1.0' },
  { label: 'Training Samples', value: '1,200 projects' },
  { label: 'Risk Bands', value: 'High ≥55 · Medium 35–55 · Low <35' },
  { label: 'Key Drivers', value: 'Court cases, legal disputes, days in stage, compensation %' },
  { label: 'Act Coverage', value: 'RFCTLARR 2013 (SIA → R&R)' },
]

export default function MLModel() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">ML Model</p>
        <h1 className="text-xl font-bold text-slate-800 mt-0.5">Model Information</h1>
        <p className="text-sm text-slate-500 mt-1">
          Overview of the predictive model used for delay risk scoring.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center">
            <Cpu size={20} className="text-brand" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Engine</p>
            <p className="text-sm font-semibold text-slate-800">XGBoost</p>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center">
            <Database size={20} className="text-emerald-600" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Features</p>
            <p className="text-sm font-semibold text-slate-800">20+ indicators</p>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center">
            <Activity size={20} className="text-amber-600" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Output</p>
            <p className="text-sm font-semibold text-slate-800">Risk score + actions</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
        <h3 className="text-sm font-semibold text-slate-700 mb-4">Model Card</h3>
        <dl className="space-y-3">
          {METRICS.map((m) => (
            <div key={m.label} className="flex flex-col sm:flex-row sm:gap-4 border-b border-slate-100 pb-3 last:border-0">
              <dt className="text-xs font-medium text-slate-500 sm:w-40 shrink-0">{m.label}</dt>
              <dd className="text-sm text-slate-800">{m.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm text-slate-600">
        <p className="font-medium text-slate-700 mb-1">Note for SIH demo</p>
        <p>
          Live metrics (ROC-AUC, feature importance) will load from backend <code className="text-xs bg-white px-1 rounded">/metrics</code> when
          your teammate connects the API. Frontend already supports API-based prediction via <code className="text-xs bg-white px-1 rounded">/predict</code>.
        </p>
      </div>
    </div>
  )
}
