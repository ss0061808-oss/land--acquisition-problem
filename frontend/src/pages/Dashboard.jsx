import { useEffect, useState } from 'react'
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid
} from 'recharts'
import { FolderOpen, ShieldAlert, AlertTriangle, CheckCircle, TrendingUp, Clock } from 'lucide-react'
import { getDashboard, getAlerts, getProjects } from '../services/api'

function StatCard({ icon: Icon, label, value, sub, color }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">{label}</p>
          <p className="text-2xl font-bold text-slate-800 mt-1">{value}</p>
          {sub && <p className="text-xs text-slate-400 mt-0.5">{sub}</p>}
        </div>
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${color}`}>
          <Icon size={20} className="text-white" />
        </div>
      </div>
    </div>
  )
}

export default function Dashboard() {
  const [stats, setStats] = useState({
    total: 0, high: 0, medium: 0, low: 0, avgRisk: 0, avgDelayDays: 0,
  })
  const [riskDist, setRiskDist] = useState([])
  const [stateRisk, setStateRisk] = useState([])
  const [alerts, setAlerts] = useState([])
  const [highRiskTable, setHighRiskTable] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      try {
        const [dash, alertData, projects] = await Promise.all([
          getDashboard().catch(() => null),
          getAlerts().catch(() => []),
          getProjects().catch(() => []),
        ])

        if (dash?.summary) {
          setStats({
            total: dash.summary.total_projects ?? 0,
            high: dash.summary.high_risk ?? 0,
            medium: dash.summary.medium_risk ?? 0,
            low: dash.summary.low_risk ?? 0,
            avgRisk: dash.summary.average_risk_score ?? 0,
            avgDelayDays: dash.summary.average_delay_days ?? 0,
          })
          setRiskDist([
            { name: 'Low', value: dash.summary.low_risk ?? 0, color: '#22c55e' },
            { name: 'Medium', value: dash.summary.medium_risk ?? 0, color: '#f59e0b' },
            { name: 'High', value: dash.summary.high_risk ?? 0, color: '#ef4444' },
          ])
          if (dash.by_state) {
            setStateRisk(
              Object.entries(dash.by_state)
                .map(([state, v]) => ({ state, high: v.high || v || 0 }))
                .sort((a, b) => b.high - a.high)
                .slice(0, 8)
            )
          }
        }

        const alertList = Array.isArray(alertData) ? alertData : (alertData?.alerts || [])
        setAlerts(
          alertList.slice(0, 5).map((a) => ({
            id: a.project_id || a.id || '—',
            name: a.project_name || a.name || 'Project',
            state: a.state || '—',
            stage: a.current_stage || a.stage || '—',
            score: a.risk_score ?? 0,
            reason: a.reason || a.message || 'High risk flagged by system',
          }))
        )

        const projList = Array.isArray(projects) ? projects : []
        const high = projList
          .filter((p) => (p.risk_category || '').toLowerCase() === 'high')
          .sort((a, b) => (b.risk_score || 0) - (a.risk_score || 0))
          .slice(0, 10)
          .map((p) => ({
            id: p.project_id || p.id,
            name: p.project_name || '—',
            state: p.state || '—',
            district: p.district || '—',
            stage: p.current_stage || '—',
            score: p.risk_score ?? 0,
            legal: p.legal_disputes ?? 0,
            court: 0,
            comp: p.compensation_pct ?? 0,
            days: p.approval_days ?? 0,
            families: p.affected_families ?? 0,
          }))
        setHighRiskTable(high)
      } catch (err) {
        console.error('Dashboard load error:', err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-slate-500">
        Loading dashboard...
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Executive Overview</p>
        <h1 className="text-xl font-bold text-slate-800 mt-0.5">Land Acquisition Risk Dashboard</h1>
        <p className="text-sm text-slate-500 mt-1">
          Live data from backend + AI risk predictions.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <StatCard icon={FolderOpen} label="Total Projects" value={stats.total.toLocaleString()} color="bg-blue-500" />
        <StatCard icon={ShieldAlert} label="High Risk" value={stats.high} color="bg-red-500" />
        <StatCard icon={AlertTriangle} label="Medium Risk" value={stats.medium} color="bg-amber-500" />
        <StatCard icon={CheckCircle} label="Low Risk" value={stats.low} color="bg-emerald-500" />
        <StatCard icon={TrendingUp} label="Avg Risk Score" value={stats.avgRisk} color="bg-indigo-500" />
        <StatCard icon={Clock} label="Avg Delay (days)" value={stats.avgDelayDays} sub="across delayed projects" color="bg-slate-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
            <h3 className="text-sm font-semibold text-slate-700">Risk Distribution</h3>
          </div>
          <div className="h-56">
            {riskDist.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={riskDist} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                    {riskDist.map((e, i) => (
                      <Cell key={i} fill={e.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-sm text-slate-400 text-center pt-20">No data yet</p>
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-red-500"></span>
            <h3 className="text-sm font-semibold text-slate-700">State-wise High Risk</h3>
          </div>
          <div className="h-56">
            {stateRisk.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stateRisk} layout="vertical" margin={{ left: 10, right: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
                  <XAxis type="number" tick={{ fontSize: 11 }} />
                  <YAxis type="category" dataKey="state" width={100} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="high" fill="#ef4444" radius={[0, 4, 4, 0]} barSize={14} name="High Risk" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-sm text-slate-400 text-center pt-20">No state data yet</p>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-2 h-2 rounded-full bg-red-500"></span>
          <h3 className="text-sm font-semibold text-slate-700">Critical Alerts – High Risk Projects</h3>
        </div>
        <div className="space-y-3">
          {alerts.length === 0 && (
            <p className="text-sm text-slate-400">No critical alerts right now.</p>
          )}
          {alerts.map((a) => (
            <div key={a.id} className="flex items-start gap-4 p-4 rounded-lg bg-red-50 border border-red-100">
              <div className="w-2 h-2 rounded-full bg-red-500 mt-1.5 shrink-0"></div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-semibold text-red-700 text-sm">{a.id}</span>
                  <span className="text-sm text-slate-700">— {a.name}</span>
                  <span className="text-xs font-semibold text-red-600 bg-red-100 px-2 py-0.5 rounded">
                    Risk {a.score}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  <span className="font-medium">{a.state}</span> · {a.stage}
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  <span className="font-medium">Why flagged:</span> {a.reason}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm overflow-x-auto">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-2 h-2 rounded-full bg-red-500"></span>
          <h3 className="text-sm font-semibold text-slate-700">Full High-Risk Projects Table</h3>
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
              <th className="pb-2.5 font-semibold pr-3">Comp %</th>
              <th className="pb-2.5 font-semibold pr-3">Days</th>
              <th className="pb-2.5 font-semibold">Families</th>
            </tr>
          </thead>
          <tbody>
            {highRiskTable.length === 0 && (
              <tr>
                <td colSpan={10} className="py-6 text-center text-slate-400">
                  No high-risk projects in database yet.
                </td>
              </tr>
            )}
            {highRiskTable.map((r) => (
              <tr key={r.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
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