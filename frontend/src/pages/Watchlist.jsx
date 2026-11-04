import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Star, Trash2 } from 'lucide-react'

const SEED = [
  { id: 'LA-RJ-2023-0123', name: 'Airport Project - Jaipur', state: 'Rajasthan', stage: 'Award', risk: 'High', score: 69.8 },
  { id: 'LA-BR-2020-0048', name: 'Railway Project - Patna', state: 'Bihar', stage: 'Possession', risk: 'High', score: 58.2 },
  { id: 'LA-WB-2020-0036', name: 'Highway Project - Howrah', state: 'West Bengal', stage: 'Possession', risk: 'High', score: 56.8 },
  { id: 'LA-MP-2021-0089', name: 'Power Plant - Singrauli', state: 'Madhya Pradesh', stage: 'Award', risk: 'High', score: 61.4 },
  { id: 'LA-UP-2022-0156', name: 'Industrial Corridor - Noida', state: 'Uttar Pradesh', stage: 'Declaration', risk: 'High', score: 54.1 },
]

function loadWatchIds() {
  try {
    return JSON.parse(localStorage.getItem('la_watchlist') || '[]')
  } catch {
    return []
  }
}

function riskClass(risk) {
  if (risk === 'High') return 'bg-red-50 text-red-700'
  if (risk === 'Medium') return 'bg-amber-50 text-amber-700'
  return 'bg-emerald-50 text-emerald-700'
}

export default function Watchlist() {
  const [ids, setIds] = useState(() => loadWatchIds())

  useEffect(() => {
    localStorage.setItem('la_watchlist', JSON.stringify(ids))
  }, [ids])

  const rows = SEED.filter((p) => ids.includes(p.id))
  const remove = (id) => setIds((list) => list.filter((x) => x !== id))
  const clearAll = () => setIds([])
  const addDemoHighRisk = () => {
    const high = SEED.filter((p) => p.risk === 'High').map((p) => p.id)
    setIds((list) => Array.from(new Set([...list, ...high])))
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <p className="text-xs font-bold text-[#000080] uppercase tracking-wider">Priority queue</p>
          <h1 className="text-xl font-bold text-slate-900 mt-1">Watchlist</h1>
          <p className="text-sm text-slate-500 mt-1">Starred files for daily follow-up</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={addDemoHighRisk} className="text-xs font-semibold border border-slate-200 bg-white px-3 py-2 rounded-lg">
            Add all high-risk (demo)
          </button>
          {ids.length > 0 && (
            <button type="button" onClick={clearAll} className="text-xs font-semibold text-red-600 border border-red-100 bg-red-50 px-3 py-2 rounded-lg">
              Clear all
            </button>
          )}
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-lg shadow-sm overflow-hidden">
        <div className="px-4 py-3 border-b bg-slate-50 flex items-center gap-2">
          <Star size={16} className="text-amber-500 fill-amber-400" />
          <span className="text-sm font-semibold">{rows.length} watched file(s)</span>
        </div>
        {rows.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500">
            No projects yet. Use “Add all high-risk (demo)” or star from Projects.
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[11px] text-slate-500 border-b">
                <th className="px-4 py-2">File ID</th>
                <th className="px-4 py-2">Project</th>
                <th className="px-4 py-2">State</th>
                <th className="px-4 py-2">Stage</th>
                <th className="px-4 py-2">Risk</th>
                <th className="px-4 py-2">Score</th>
                <th className="px-4 py-2" />
              </tr>
            </thead>
            <tbody>
              {rows.map((p) => (
                <tr key={p.id} className="border-b border-slate-50">
                  <td className="px-4 py-3 font-mono text-xs">
                    <Link to={`/projects/${p.id}`} className="text-[#000080] font-semibold hover:underline">{p.id}</Link>
                  </td>
                  <td className="px-4 py-3 font-medium">{p.name}</td>
                  <td className="px-4 py-3">{p.state}</td>
                  <td className="px-4 py-3">{p.stage}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded ${riskClass(p.risk)}`}>{p.risk}</span>
                  </td>
                  <td className="px-4 py-3 font-semibold">{p.score}</td>
                  <td className="px-4 py-3">
                    <button type="button" onClick={() => remove(p.id)} className="text-slate-400 hover:text-red-600">
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}