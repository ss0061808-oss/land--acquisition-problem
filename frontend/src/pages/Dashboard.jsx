import { Link } from 'react-router-dom'
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts'
import {
  FolderOpen,
  ShieldAlert,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  Clock,
  Brain,
  ArrowRight,
  Lightbulb,
  Database,
} from 'lucide-react'

const STATS = {
  total: 1200,
  high: 33,
  medium: 492,
  low: 675,
  avgRisk: 33.7,
  avgDelayDays: 48,
}

const RISK_DIST = [
  { name: 'Low', value: 675, color: '#22c55e' },
  { name: 'Medium', value: 492, color: '#f59e0b' },
  { name: 'High', value: 33, color: '#ef4444' },
]

const STATE_RISK = [
  { state: 'West Bengal', high: 6 },
  { state: 'Bihar', high: 5 },
  { state: 'Madhya Pradesh', high: 4 },
  { state: 'Uttar Pradesh', high: 3 },
  { state: 'Rajasthan', high: 3 },
  { state: 'Odisha', high: 3 },
  { state: 'Kerala', high: 2 },
  { state: 'Karnataka', high: 2 },
]

const ALERTS = [
  {
    id: 'LA-RJ-2023-0123',
    name: 'Airport Project - Jaipur',
    state: 'Rajasthan',
    stage: 'Award',
    score: 69.8,
    reason: '3 legal disputes | stuck 149 days in Award | only 42% compensation paid',
  },
  {
    id: 'LA-WB-2020-0036',
    name: 'Highway Project - Howrah',
    state: 'West Bengal',
    stage: 'Possession',
    score: 56.8,
    reason: 'Court cases active | ownership conflicts | delayed R&R',
  },
  {
    id: 'LA-BR-2020-0048',
    name: 'Railway Project - Patna',
    state: 'Bihar',
    stage: 'Possession',
    score: 58.2,
    reason: 'High historical delay rate | pending approvals | low coordination',
  },
]

const HIGH_RISK_TABLE = [
  {
    id: 'LA-RJ-2023-0123',
    name: 'Airport Project - Jaipur',
    state: 'Rajasthan',
    district: 'Jaipur',
    stage: 'Award',
    score: 69.8,
    legal: 3,
    court: 1,
    comp: 42,
    days: 149,
    families: 210,
  },
  {
    id: 'LA-BR-2020-0048',
    name: 'Railway Project - Patna',
    state: 'Bihar',
    district: 'Patna',
    stage: 'Possession',
    score: 58.2,
    legal: 2,
    court: 2,
    comp: 55,
    days: 180,
    families: 320,
  },
  {
    id: 'LA-WB-2020-0036',
    name: 'Highway Project - Howrah',
    state: 'West Bengal',
    district: 'Howrah',
    stage: 'Possession',
    score: 56.8,
    legal: 2,
    court: 1,
    comp: 48,
    days: 165,
    families: 185,
  },
  {
    id: 'LA-MP-2021-0089',
    name: 'Power Plant - Singrauli',
    state: 'Madhya Pradesh',
    district: 'Singrauli',
    stage: 'Award',
    score: 61.4,
    legal: 4,
    court: 2,
    comp: 35,
    days: 200,
    families: 450,
  },
  {
    id: 'LA-UP-2022-0156',
    name: 'Industrial Corridor - Noida',
    state: 'Uttar Pradesh',
    district: 'Gautam Buddha Nagar',
    stage: 'Declaration',
    score: 54.1,
    legal: 1,
    court: 1,
    comp: 60,
    days: 120,
    families: 280,
  },
]

function StatCard({ title, value, subtitle, icon: Icon, accent }) {
  return (
    <div className="bg-white rounded-lg border border-slate-200 p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500">{title}</p>
          <p className={`text-2xl font-bold mt-1 ${accent || 'text-slate-900'}`}>{value}</p>
          {subtitle && <p className="text-[11px] text-slate-400 mt-1">{subtitle}</p>}
        </div>
        <div className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-500">
          <Icon size={20} />
        </div>
      </div>
    </div>
  )
}

export default function Dashboard() {
  const userName = localStorage.getItem('userName') || 'Officer'
  const role = localStorage.getItem('role') || 'field_officer'

  const roleTitle =
    role === 'admin'
      ? 'Administrator Dashboard'
      : role === 'project_officer'
        ? 'Project Officer Dashboard'
        : 'Field Officer Dashboard'

  const roleHint =
    role === 'admin'
      ? 'Full system access — data, ML, monitoring, all modules.'
      : role === 'project_officer'
        ? 'Add projects, run AI prediction, track high-risk cases.'
        : 'Update project progress and view assigned recommendations.'

  const isStaff = role === 'admin' || role === 'project_officer'

  return (
    <div className="space-y-6">
      {/* Official header card — matches Landing style */}
      <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
          <div>
            <p className="text-xs font-bold text-blue-900 uppercase tracking-wider">
              Executive overview · Official dashboard
            </p>
            <h1 className="text-xl font-bold text-slate-900 mt-1">{roleTitle}</h1>
            <p className="text-sm text-slate-600 mt-1">
              Welcome, <span className="font-semibold text-slate-800">{userName}</span>. {roleHint}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {isStaff && (
              <Link
                to="/prediction"
                className="inline-flex items-center gap-1.5 text-xs font-semibold bg-slate-900 text-white px-3 py-2 rounded-lg hover:bg-slate-800"
              >
                <Brain size={14} />
                Run AI Prediction
              </Link>
            )}
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-xs font-semibold border border-slate-200 bg-white text-slate-700 px-3 py-2 rounded-lg hover:bg-slate-50"
            >
              <FolderOpen size={14} />
              {role === 'field_officer' ? 'Update Projects' : 'All Projects'}
            </Link>
            <Link
              to="/recommendations"
              className="inline-flex items-center gap-1.5 text-xs font-semibold border border-slate-200 bg-white text-slate-700 px-3 py-2 rounded-lg hover:bg-slate-50"
            >
              <Lightbulb size={14} />
              Actions
            </Link>
            {role === 'admin' && (
              <Link
                to="/data"
                className="inline-flex items-center gap-1.5 text-xs font-semibold border border-slate-200 bg-white text-slate-700 px-3 py-2 rounded-lg hover:bg-slate-50"
              >
                <Database size={14} />
                Data
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
        <StatCard title="Total Projects" value={STATS.total} subtitle="Portfolio size" icon={FolderOpen} />
        <StatCard title="High Risk" value={STATS.high} subtitle="Need intervention" icon={ShieldAlert} accent="text-red-600" />
        <StatCard title="Medium Risk" value={STATS.medium} subtitle="Monitor closely" icon={AlertTriangle} accent="text-amber-600" />
        <StatCard title="Low Risk" value={STATS.low} subtitle="On track" icon={CheckCircle} accent="text-emerald-600" />
        <StatCard title="Avg Risk Score" value={STATS.avgRisk} subtitle="Out of 100" icon={TrendingUp} />
        <StatCard title="Avg Delay Days" value={STATS.avgDelayDays} subtitle="Estimated lag" icon={Clock} />
      </div>

      {/* Charts — Admin & Officer only */}
      {isStaff && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-white rounded-lg border border-slate-200 p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-800 mb-4">Risk Distribution</h3>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={RISK_DIST}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={3}
                  >
                    {RISK_DIST.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-4 mt-2">
              {RISK_DIST.map((d) => (
                <div key={d.name} className="flex items-center gap-1.5 text-xs text-slate-600">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
                  {d.name} ({d.value})
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg border border-slate-200 p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-800 mb-4">High-Risk Projects by State</h3>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={STATE_RISK} layout="vertical" margin={{ left: 10, right: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                  <XAxis type="number" allowDecimals={false} tick={{ fontSize: 11 }} />
                  <YAxis type="category" dataKey="state" width={100} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="high" fill="#ef4444" radius={[0, 4, 4, 0]} name="High risk" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* Critical alerts */}
      <div className="bg-white rounded-lg border border-slate-200 p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-2 h-2 rounded-full bg-red-500" />
          <h3 className="text-sm font-semibold text-slate-800">Critical Alerts</h3>
          <span className="text-xs text-slate-400 ml-auto">Priority intervention queue</span>
        </div>
        <div className="space-y-3">
          {ALERTS.map((a) => (
            <div
              key={a.id}
              className="flex flex-col sm:flex-row sm:items-center gap-3 p-3 rounded-lg bg-red-50/50 border border-red-100"
            >
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-slate-500">{a.id}</span>
                  <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-semibold">
                    Score {a.score}
                  </span>
                  <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded">{a.stage}</span>
                </div>
                <p className="text-sm font-medium text-slate-800 mt-1">{a.name}</p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {a.state} · {a.reason}
                </p>
              </div>
              {isStaff && (
                <Link
                  to="/prediction"
                  className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-blue-900 hover:underline"
                >
                  Analyze
                  <ArrowRight size={12} />
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* High-risk table */}
      <div className="bg-white rounded-lg border border-slate-200 p-5 shadow-sm overflow-x-auto">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-2 h-2 rounded-full bg-red-500" />
          <h3 className="text-sm font-semibold text-slate-800">High-Risk Projects</h3>
          <Link to="/projects" className="text-xs text-blue-900 font-medium ml-auto hover:underline">
            View all →
          </Link>
        </div>
        <table className="w-full text-sm min-w-[900px]">
          <thead>
            <tr className="border-b border-slate-200 text-left text-[11px] text-slate-500 uppercase tracking-wide">
              <th className="pb-2.5 font-semibold pr-3">Project ID</th>
              <th className="pb-2.5 font-semibold pr-3">Project Name</th>
              <th className="pb-2.5 font-semibold pr-3">State</th>
              <th className="pb-2.5 font-semibold pr-3">District</th>
              <th className="pb-2.5 font-semibold pr-3">Stage</th>
              <th className="pb-2.5 font-semibold pr-3">Risk Score</th>
              <th className="pb-2.5 font-semibold pr-3">Legal</th>
              <th className="pb-2.5 font-semibold pr-3">Court</th>
              <th className="pb-2.5 font-semibold pr-3">Comp %</th>
              <th className="pb-2.5 font-semibold pr-3">Days</th>
              <th className="pb-2.5 font-semibold">Families</th>
            </tr>
          </thead>
          <tbody>
            {HIGH_RISK_TABLE.map((r) => (
              <tr key={r.id} className="border-b border-slate-100 hover:bg-slate-50">
                <td className="py-2.5 pr-3 font-medium text-slate-700 whitespace-nowrap">{r.id}</td>
                <td className="py-2.5 pr-3 text-slate-700">{r.name}</td>
                <td className="py-2.5 pr-3 text-slate-600">{r.state}</td>
                <td className="py-2.5 pr-3 text-slate-600">{r.district}</td>
                <td className="py-2.5 pr-3">
                  <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded">{r.stage}</span>
                </td>
                <td className="py-2.5 pr-3">
                  <span className="font-semibold text-red-600">{r.score}</span>
                </td>
                <td className="py-2.5 pr-3 text-slate-600">{r.legal}</td>
                <td className="py-2.5 pr-3 text-slate-600">{r.court}</td>
                <td className="py-2.5 pr-3 text-slate-600">{r.comp}%</td>
                <td className="py-2.5 pr-3 text-slate-600">{r.days}</td>
                <td className="py-2.5 text-slate-600">{r.families}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}