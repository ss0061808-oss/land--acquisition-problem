const API_BASE = 'https://land-acquisition-problem-2.onrender.com'
async function request(path, options = {}) {
  const token = localStorage.getItem('token')
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  }
  const res = await fetch(`${API_BASE}${path}`, { ...options, headers })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.detail || `API error ${res.status}`)
  }
  return res.json()
}

export const login = (data) =>
  request('/auth/login', { method: 'POST', body: JSON.stringify(data) })

export const signup = (data) =>
  request('/auth/signup', { method: 'POST', body: JSON.stringify(data) })

export const getMe = () => request('/auth/me')
export const getDashboard = () => request('/dashboard/')
export const getProjects = () => request('/projects/')
export const getProject = (id) => request(`/projects/${id}`)
export const createProject = (data) =>
  request('/projects/', { method: 'POST', body: JSON.stringify(data) })
export const predict = (data) =>
  request('/predict/', { method: 'POST', body: JSON.stringify(data) })
export const getAlerts = () => request('/alerts/')
export const retrainModel = () => request('/retrain/', { method: 'POST' })

export async function predictRisk(projectData) {
  return predict(projectData)
}

export async function healthCheck() {
  try {
    return await request('/')
  } catch {
    return { status: 'down' }
  }
}

export const getDistricts = async () => {
  const data = await getProjects()
  return [...new Set(data.map((p) => p.district).filter(Boolean))].sort()
}

export const getStages = () =>
  Promise.resolve(['Notification', 'Survey', 'Compensation', 'Possession', 'R&R', 'Completed'])

export { API_BASE }