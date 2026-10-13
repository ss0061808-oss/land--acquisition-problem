import {
  ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar
} from 'recharts'

const CORR = [
  { feature: 'Court Cases', corr: 0.42 },
  { feature: 'Legal Disputes', corr: 0.38 },
  { feature: 'Days in Stage', corr: 0.35 },
  { feature: 'Ownership Conflicts', corr: 0.31 },
  { feature: 'Pending Approvals', corr: 0.28 },
  { feature: 'Hist. Delay Rate', corr: 0.25 },
  { feature: 'Affected Families', corr: 0.18 },
  { feature: 'Compensation %', corr: -0.22 },
  { feature: 'Coordination', corr: -0.30 },
  { feature: 'Land Record Quality', corr: -0.27 },
]

export default function Analytics() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Analytics</p>
        <h1 className="text-xl font-bold text-slate-800 mt-0.5">Deep Insights</h1>
        <p className="text-sm text-slate-500 mt-1">Feature correlations and risk drivers</p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
        <h3 className="text-sm font-semibold text-slate-700 mb-4">Feature Correlation with Risk Score</h3>
        <div className="h-96">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={CORR} layout="vertical" margin={{ left: 20, right: 20 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
              <XAxis type="number" domain={[-0.4, 0.5]} tick={{ fontSize: 11 }} />
              <YAxis type="category" dataKey="feature" width={130} tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="corr" fill="#4f46e5" radius={[0, 4, 4, 0]} barSize={16} name="Correlation" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="text-xs text-slate-500 mt-3">
          Positive values increase risk · Negative values decrease risk. Court cases, legal disputes and days in stage are strongest delay drivers.
        </p>
      </div>
    </div>
  )
}
