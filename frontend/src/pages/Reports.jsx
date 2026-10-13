import { FileText, Download, Calendar } from 'lucide-react'

const REPORTS = [
  {
    id: 'RPT-2026-001',
    title: 'Weekly High-Risk Summary',
    type: 'Executive',
    date: '05 Oct 2026',
    projects: 33,
    desc: 'All high-risk projects with recommended interventions for the week.',
  },
  {
    id: 'RPT-2026-002',
    title: 'State-wise Delay Analysis — Rajasthan',
    type: 'State',
    date: '04 Oct 2026',
    projects: 12,
    desc: 'Risk distribution and bottleneck stages for Rajasthan portfolio.',
  },
  {
    id: 'RPT-2026-003',
    title: 'Project Risk Assessment — LA-RJ-2023-0123',
    type: 'Project',
    date: '04 Oct 2026',
    projects: 1,
    desc: 'Full risk report: indicators, prediction, and action list for Jaipur Airport.',
  },
  {
    id: 'RPT-2026-004',
    title: 'Compensation Disbursement Watchlist',
    type: 'Thematic',
    date: '03 Oct 2026',
    projects: 48,
    desc: 'Projects with compensation below 50% in Award/Possession/RR stages.',
  },
  {
    id: 'RPT-2026-005',
    title: 'Monthly Portfolio Risk Trend',
    type: 'Executive',
    date: '01 Oct 2026',
    projects: 1200,
    desc: 'Month-on-month risk score and delay rate across all monitored projects.',
  },
]

function downloadDemo(report) {
  const text = [
    '='.repeat(60),
    report.title.toUpperCase(),
    '='.repeat(60),
    '',
    `Report ID   : ${report.id}`,
    `Type        : ${report.type}`,
    `Generated   : ${report.date}`,
    `Projects    : ${report.projects}`,
    '',
    report.desc,
    '',
    'This is a demo report from LA Predict frontend.',
    'Live exports will connect to backend when available.',
    '',
    '='.repeat(60),
  ].join('\n')
  const blob = new Blob([text], { type: 'text/plain' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${report.id}.txt`
  a.click()
  URL.revokeObjectURL(url)
}

export default function Reports() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Reports</p>
        <h1 className="text-xl font-bold text-slate-800 mt-0.5">Downloadable Reports</h1>
        <p className="text-sm text-slate-500 mt-1">
          Executive, state and project-level risk reports for governance review.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {REPORTS.map((r) => (
          <div
            key={r.id}
            className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col sm:flex-row sm:items-center gap-4 justify-between"
          >
            <div className="flex items-start gap-3">
              <div className="w-11 h-11 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0">
                <FileText size={20} className="text-brand" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800">{r.title}</p>
                <p className="text-xs text-slate-500 mt-0.5">{r.desc}</p>
                <div className="flex flex-wrap gap-3 mt-2 text-[11px] text-slate-500">
                  <span className="flex items-center gap-1">
                    <Calendar size={12} /> {r.date}
                  </span>
                  <span className="bg-slate-100 px-2 py-0.5 rounded">{r.type}</span>
                  <span>{r.projects} project{r.projects > 1 ? 's' : ''}</span>
                  <span className="font-mono text-slate-400">{r.id}</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => downloadDemo(r)}
              className="flex items-center justify-center gap-2 shrink-0 px-4 py-2 rounded-lg border border-brand text-brand hover:bg-brand hover:text-white text-sm font-semibold transition-colors"
            >
              <Download size={16} />
              Download
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
