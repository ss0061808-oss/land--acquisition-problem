import { useMemo, useState } from 'react'

const recommendations = [
  {
    id: 'REC-001',
    projectId: 'LA-001',
    project: 'National Highway Development',
    state: 'Madhya Pradesh',
    district: 'Guna',
    risk: 'High',
    priority: 'Critical',
    factor: 'Pending approvals',
    action:
      'Escalate pending administrative approvals to the higher authority and track each approval milestone.',
    department: 'District Administration',
    status: 'Pending',
  },
  {
    id: 'REC-002',
    projectId: 'LA-004',
    project: 'Expressway Development',
    state: 'Maharashtra',
    district: 'Pune',
    risk: 'High',
    priority: 'Critical',
    factor: 'Legal dispute',
    action:
      'Prioritize pending legal cases and coordinate with the legal team for faster resolution.',
    department: 'Legal Cell',
    status: 'In Progress',
  },
  {
    id: 'REC-003',
    projectId: 'LA-001',
    project: 'National Highway Development',
    state: 'Madhya Pradesh',
    district: 'Guna',
    risk: 'High',
    priority: 'High',
    factor: 'Compensation delay',
    action:
      'Review pending compensation cases and prioritize release of eligible compensation.',
    department: 'Land Acquisition Authority',
    status: 'Pending',
  },
  {
    id: 'REC-004',
    projectId: 'LA-002',
    project: 'Railway Infrastructure Expansion',
    state: 'Uttar Pradesh',
    district: 'Lucknow',
    risk: 'Medium',
    priority: 'Medium',
    factor: 'Incomplete documentation',
    action:
      'Complete missing land and project documentation before the next acquisition stage.',
    department: 'Project Authority',
    status: 'Pending',
  },
  {
    id: 'REC-005',
    projectId: 'LA-004',
    project: 'Expressway Development',
    state: 'Maharashtra',
    district: 'Pune',
    risk: 'High',
    priority: 'High',
    factor: 'Rehabilitation challenge',
    action:
      'Increase monitoring of rehabilitation and resettlement progress for affected families.',
    department: 'R&R Department',
    status: 'In Progress',
  },
  {
    id: 'REC-006',
    projectId: 'LA-003',
    project: 'Industrial Corridor Project',
    state: 'Rajasthan',
    district: 'Kota',
    risk: 'Low',
    priority: 'Low',
    factor: 'Rehabilitation progress',
    action:
      'Continue routine monitoring and maintain the current rehabilitation progress.',
    department: 'Project Authority',
    status: 'Monitoring',
  },
]

function priorityClass(priority) {
  if (priority === 'Critical') return 'bg-red-100 text-red-700'
  if (priority === 'High') return 'bg-orange-100 text-orange-700'
  if (priority === 'Medium') return 'bg-yellow-100 text-yellow-700'
  return 'bg-green-100 text-green-700'
}

function riskClass(risk) {
  if (risk === 'High') return 'bg-red-100 text-red-700'
  if (risk === 'Medium') return 'bg-yellow-100 text-yellow-700'
  return 'bg-green-100 text-green-700'
}

export default function Recommendations() {
  const [riskFilter, setRiskFilter] = useState('All')
  const [priorityFilter, setPriorityFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [search, setSearch] = useState('')

  const filteredRecommendations = useMemo(() => {
    const text = search.toLowerCase().trim()
    return recommendations.filter((item) => {
      const matchesSearch =
        !text ||
        item.project.toLowerCase().includes(text) ||
        item.projectId.toLowerCase().includes(text) ||
        item.state.toLowerCase().includes(text) ||
        item.district.toLowerCase().includes(text) ||
        item.factor.toLowerCase().includes(text)
      const matchesRisk = riskFilter === 'All' || item.risk === riskFilter
      const matchesPriority = priorityFilter === 'All' || item.priority === priorityFilter
      const matchesStatus = statusFilter === 'All' || item.status === statusFilter
      return matchesSearch && matchesRisk && matchesPriority && matchesStatus
    })
  }, [search, riskFilter, priorityFilter, statusFilter])

  const criticalCount = recommendations.filter((item) => item.priority === 'Critical').length
  const pendingCount = recommendations.filter((item) => item.status === 'Pending').length
  const highRiskCount = recommendations.filter((item) => item.risk === 'High').length

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Decision Support</p>
        <h1 className="text-xl font-bold text-slate-800 mt-1">Recommendations</h1>
        <p className="text-sm text-slate-500 mt-1">
          Preventive actions for projects at risk of land acquisition delay.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <p className="text-xs text-slate-500">Critical Actions</p>
          <p className="text-2xl font-bold text-red-600 mt-2">{criticalCount}</p>
          <p className="text-xs text-slate-400 mt-1">Immediate intervention required</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <p className="text-xs text-slate-500">High Risk Projects</p>
          <p className="text-2xl font-bold text-orange-600 mt-2">{highRiskCount}</p>
          <p className="text-xs text-slate-400 mt-1">Projects requiring attention</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <p className="text-xs text-slate-500">Pending Actions</p>
          <p className="text-2xl font-bold text-blue-600 mt-2">{pendingCount}</p>
          <p className="text-xs text-slate-400 mt-1">Actions waiting for intervention</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search project or risk factor..."
            className="px-3 py-2 border border-slate-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select value={riskFilter} onChange={(e) => setRiskFilter(e.target.value)} className="px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white">
            <option value="All">All Risk</option>
            <option value="High">High Risk</option>
            <option value="Medium">Medium Risk</option>
            <option value="Low">Low Risk</option>
          </select>
          <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)} className="px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white">
            <option value="All">All Priority</option>
            <option value="Critical">Critical</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white">
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Monitoring">Monitoring</option>
          </select>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <p className="text-sm text-slate-500">
          Showing <span className="font-semibold text-slate-700">{filteredRecommendations.length}</span> recommendations
        </p>
        <button
          onClick={() => {
            setSearch('')
            setRiskFilter('All')
            setPriorityFilter('All')
            setStatusFilter('All')
          }}
          className="text-sm text-blue-600 hover:text-blue-800"
        >
          Clear Filters
        </button>
      </div>

      <div className="space-y-4">
        {filteredRecommendations.map((item) => (
          <div key={item.id} className="bg-white rounded-xl border border-slate-200 p-5">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-slate-400">{item.id}</span>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${priorityClass(item.priority)}`}>{item.priority}</span>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${riskClass(item.risk)}`}>{item.risk} Risk</span>
                </div>
                <h2 className="text-base font-semibold text-slate-800 mt-3">{item.project}</h2>
                <p className="text-xs text-slate-400 mt-1">{item.projectId} · {item.district}, {item.state}</p>
              </div>
              <span className="text-xs font-medium text-slate-500">Status: {item.status}</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
              <div>
                <p className="text-xs text-slate-500">Delay Factor</p>
                <p className="text-sm font-semibold text-slate-700 mt-1">{item.factor}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Responsible Department</p>
                <p className="text-sm font-semibold text-slate-700 mt-1">{item.department}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Priority</p>
                <p className="text-sm font-semibold text-slate-700 mt-1">{item.priority}</p>
              </div>
            </div>
            <div className="mt-5 bg-blue-50 border border-blue-100 rounded-lg p-4">
              <p className="text-xs font-semibold text-blue-700 uppercase">Recommended Action</p>
              <p className="text-sm text-slate-700 mt-2">{item.action}</p>
            </div>
          </div>
        ))}
      </div>

      {filteredRecommendations.length === 0 && (
        <div className="bg-white rounded-xl border border-slate-200 p-10 text-center text-slate-400">
          No recommendations found for the selected filters.
        </div>
      )}
    </div>
  )
}
