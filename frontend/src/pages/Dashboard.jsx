import { Link } from 'react-router-dom'
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
} from 'recharts'
import {
  FolderOpen, ShieldAlert, AlertTriangle, CheckCircle,
  TrendingUp, Clock, Brain, ArrowRight, Lightbulb,
  ClipboardList, Map, Activity,
} from 'lucide-react'

const STATS = {
  total: 1200, high: 33, medium: 492, low: 675, avgRisk: 33.7, avgDelayDays: 48,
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

const FIELD_TASKS = [
  { id: 'LA-BR-2020-0048', name: 'Railway Project - Patna', task: 'Update possession progress', stage: 'Possession', progress: 55 },
  { id: 'LA-WB-2020-0036', name: 'Highway Project - Howrah', task: 'Field verification of parcels', stage: 'Possession', progress: 48 },
  { id: 'LA-RJ-2023-0123', name: 'Airport Project - Jaipur', task: 'Submit site photos / remarks', stage: 'Award', progress: 40 },
]

function StatCard({ title, value, subtitle, icon: Icon, accent }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500">{title}</p>
          <p className={`text-2xl font-bold mt-1 ${accent || 'text-slate-800'}`}>{value}</p>
          {subtitle && <p className="text-[11px] text-slate-400 mt-1">{subtitle}</p>}
        </div>
        <div className="w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center text-slate-500">
          <Icon size={20} />
        </div>
      </div>
    </div>
  )
}

function AdminDashboard({ name }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <p className="text-xs font-bold text-[#000080] uppercase tracking-wider">Administrator dashboard</p>
          <h1 className="text-xl font-bold text-slate-900 mt-1">Welcome, {name}</h1>
          <p className="text-sm text-slate-500 mt-1">
            Full system access — users, data, ML, monitoring, all modules.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link to="/users" className="text-xs font-semibold bg-[#000080] text-white px-3 py-2 rounded-lg">
            Manage Users
          </Link>
          <Link to="/data" className="text-xs font-semibold border border-slate-200 bg-white px-3 py-2 rounded-lg">
            Data
          </Link>
          <Link to="/ml" className="text-xs font-semibold border border-slate-200 bg-white px-3 py-2 rounded-lg">
            ML Model
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
        <StatCard title="Total Projects" value={STATS.total} subtitle="Portfolio size" icon={FolderOpen} />
        <StatCard title="High Risk" value={STATS.high} subtitle="Need intervention" icon={ShieldAlert} accent="text-red-600" />
        <StatCard title="Medium Risk" value={STATS.medium} subtitle="Monitor closely" icon={AlertTriangle} accent="text-amber-600" />
        <StatCard title="Low Risk" value={STATS.low} subtitle="On track" icon={CheckCircle} accent="text-emerald-600" />
        <StatCard title="Avg Risk Score" value={STATS.avgRisk} subtitle="Out of 100" icon={TrendingUp} />
        <StatCard title="Avg Delay Days" value={STATS.avgDelayDays} subtitle="Estimated lag" icon={Clock} />
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
          <p className="text-sm font-semibold text-slate-800 mb-3">Risk distribution</p>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={RISK_DIST} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80}>
                  {RISK_DIST.map((e) => (
                    <Cell key={e.name} fill={e.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
          <p className="text-sm font-semibold text-slate-800 mb-3">High-risk by state</p>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={STATE_RISK} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis type="category" dataKey="state" width={100} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="high" fill="#ef4444" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="px-4 py-3 border-b bg-slate-50 flex items-center justify-between">
          <p className="text-sm font-semibold text-slate-800">Critical alerts</p>
          <Link to="/users" className="text-xs font-semibold text-[#000080]">User controls →</Link>
        </div>
        <ul className="divide-y">
          {ALERTS.map((a) => (
            <li key={a.id} className="px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-2">
              <div className="flex-1">
                <p className="text-sm font-semibold text-slate-800">{a.name}</p>
                <p className="text-xs text-slate-500">{a.id} · {a.stage} · score {a.score}</p>
                <p className="text-xs text-slate-500 mt-1">{a.reason}</p>
              </div>
              <Link to={`/projects/${a.id}`} className="text-xs font-semibold text-[#000080]">Analyze →</Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function OfficerDashboard({ name }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <p className="text-xs font-bold text-emerald-700 uppercase tracking-wider">Project Officer dashboard</p>
          <h1 className="text-xl font-bold text-slate-900 mt-1">Welcome, {name}</h1>
          <p className="text-sm text-slate-500 mt-1">
            Add projects, run AI prediction, track high-risk cases. (No user admin / ML training)
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link to="/projects" className="text-xs font-semibold bg-emerald-700 text-white px-3 py-2 rounded-lg">
            Projects
          </Link>
          <Link to="/prediction" className="text-xs font-semibold border border-emerald-200 bg-emerald-50 text-emerald-800 px-3 py-2 rounded-lg">
            Run AI Prediction
          </Link>
          <Link to="/gis" className="text-xs font-semibold border border-slate-200 bg-white px-3 py-2 rounded-lg">
            GIS Map
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard title="Portfolio" value={STATS.total} subtitle="Visible projects" icon={FolderOpen} />
        <StatCard title="High risk" value={STATS.high} subtitle="Your focus queue" icon={ShieldAlert} accent="text-red-600" />
        <StatCard title="Avg risk" value={STATS.avgRisk} subtitle="Score" icon={TrendingUp} />
        <StatCard title="Avg delay" value={STATS.avgDelayDays} subtitle="Days" icon={Clock} />
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <div className="bg-white border border-emerald-100 rounded-xl p-4 shadow-sm">
          <p className="text-sm font-semibold text-slate-800 mb-2">Today — officer actions</p>
          <ul className="space-y-2 text-sm text-slate-600">
            <li className="flex items-center gap-2"><Brain size={14} className="text-emerald-600" /> Refresh AI scores on high-risk files</li>
            <li className="flex items-center gap-2"><FolderOpen size={14} className="text-emerald-600" /> Create / update project records</li>
            <li className="flex items-center gap-2"><Map size={14} className="text-emerald-600" /> Review GIS risk clusters</li>
            <li className="flex items-center gap-2"><Lightbulb size={14} className="text-emerald-600" /> Apply recommendations</li>
          </ul>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
          <p className="text-sm font-semibold text-slate-800 mb-3">Risk mix</p>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={RISK_DIST} dataKey="value" nameKey="name" innerRadius={45} outerRadius={70}>
                  {RISK_DIST.map((e) => (
                    <Cell key={e.name} fill={e.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="px-4 py-3 border-b bg-emerald-50 flex items-center justify-between">
          <p className="text-sm font-semibold text-slate-800">High-risk queue</p>
          <Link to="/projects" className="text-xs font-semibold text-emerald-700">All projects →</Link>
        </div>
        <ul className="divide-y">
          {ALERTS.map((a) => (
            <li key={a.id} className="px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-2">
              <div className="flex-1">
                <p className="text-sm font-semibold">{a.name}</p>
                <p className="text-xs text-slate-500">{a.id} · {a.stage} · {a.score}</p>
              </div>
              <Link to={`/projects/${a.id}`} className="text-xs font-semibold text-emerald-700 inline-flex items-center gap-1">
                Open <ArrowRight size={12} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function FieldDashboard({ name }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <p className="text-xs font-bold text-amber-700 uppercase tracking-wider">Field Officer dashboard</p>
          <h1 className="text-xl font-bold text-slate-900 mt-1">Welcome, {name}</h1>
          <p className="text-sm text-slate-500 mt-1">
            Update stage progress and field remarks. Account is issued by Administrator only.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link to="/projects" className="text-xs font-semibold bg-amber-600 text-white px-3 py-2 rounded-lg">
            My projects
          </Link>
          <Link to="/briefing" className="text-xs font-semibold border border-amber-200 bg-amber-50 text-amber-900 px-3 py-2 rounded-lg">
            Daily briefing
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        <StatCard title="Assigned updates" value={FIELD_TASKS.length} subtitle="Pending field tasks" icon={ClipboardList} accent="text-amber-700" />
        <StatCard title="High risk nearby" value={STATS.high} subtitle="Portfolio context" icon={AlertTriangle} accent="text-red-600" />
        <StatCard title="AI monitoring" value="On" subtitle="System status" icon={Activity} accent="text-emerald-600" />
      </div>

      <div className="bg-white border border-amber-100 rounded-xl shadow-sm overflow-hidden">
        <div className="px-4 py-3 border-b bg-amber-50">
          <p className="text-sm font-semibold text-slate-800">Today&apos;s field tasks</p>
          <p className="text-xs text-slate-500">Open project → Update progress / stage / remarks</p>
        </div>
        <ul className="divide-y">
          {FIELD_TASKS.map((t) => (
            <li key={t.id} className="px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-2">
              <div className="flex-1">
                <p className="text-sm font-semibold text-slate-800">{t.name}</p>
                <p className="text-xs text-slate-500">{t.id} · {t.stage} · progress {t.progress}%</p>
                <p className="text-xs text-amber-800 mt-1 font-medium">{t.task}</p>
              </div>
              <Link to="/projects" className="text-xs font-semibold bg-amber-600 text-white px-3 py-1.5 rounded-lg">
                Update
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm text-slate-600">
        <p className="font-semibold text-slate-800 mb-1">Field access</p>
        <p className="text-xs">
          You cannot create accounts or manage users. For login issues contact Administrator.
          Modules like Data Management and ML Model are admin-only.
        </p>
      </div>
    </div>
  )
}

export default function Dashboard() {
  const role = localStorage.getItem('role') || 'field_officer'
  const name = localStorage.getItem('userName') || 'User'

  if (role === 'admin') return <AdminDashboard name={name} />
  if (role === 'project_officer') return <OfficerDashboard name={name} />
  return <FieldDashboard name={name} />
}