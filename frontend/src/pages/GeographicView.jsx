import { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, CircleMarker } from 'react-leaflet'
import { getProjects } from '../services/api'

// Default India center
const INDIA_CENTER = [22.5, 79]
const DEFAULT_ZOOM = 5

// District fallback coordinates (agar DB me lat/long nahi)
const DISTRICT_COORDS = {
  Pune: [18.5204, 73.8567],
  Nagpur: [21.1458, 79.0882],
  Nashik: [19.9975, 73.7898],
  Lucknow: [26.8467, 80.9462],
  Kanpur: [26.4499, 80.3319],
  Varanasi: [25.3176, 82.9739],
  Jaipur: [26.9124, 75.7873],
  Jodhpur: [26.2389, 73.0243],
  Udaipur: [24.5854, 73.7125],
  Patna: [25.5941, 85.1376],
  Gaya: [24.7914, 85.0002],
  Muzaffarpur: [26.1209, 85.3647],
  Mumbai: [19.076, 72.8777],
  Delhi: [28.6139, 77.209],
  Kolkata: [22.5726, 88.3639],
  Chennai: [13.0827, 80.2707],
  Bengaluru: [12.9716, 77.5946],
  Hyderabad: [17.385, 78.4867],
  Bhopal: [23.2599, 77.4126],
  Indore: [22.7196, 75.8577],
}

function riskColor(risk) {
  const r = (risk || '').toLowerCase()
  if (r === 'high') return '#ef4444'
  if (r === 'medium') return '#f59e0b'
  return '#22c55e'
}

export default function GeographicView() {
  const [points, setPoints] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getProjects()
      .then((data) => {
        const list = Array.isArray(data) ? data : []
        const mapped = list
          .map((p) => {
            let lat = p.latitude
            let lng = p.longitude
            if (lat == null || lng == null) {
              const fallback = DISTRICT_COORDS[p.district]
              if (fallback) {
                lat = fallback[0]
                lng = fallback[1]
              }
            }
            if (lat == null || lng == null) return null
            return {
              id: p.project_id || p.id,
              name: p.project_name || 'Project',
              district: p.district || '—',
              state: p.state || '—',
              risk: p.risk_category || 'Low',
              score: p.risk_score ?? 0,
              stage: p.current_stage || '—',
              lat: Number(lat),
              lng: Number(lng),
            }
          })
          .filter(Boolean)
        setPoints(mapped)
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-slate-500">
        Loading map...
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">GIS Risk Map</p>
        <h1 className="text-xl font-bold text-slate-800 mt-0.5">Geographic Risk Distribution</h1>
        <p className="text-sm text-slate-500 mt-1">
          Projects on map — Red High, Orange Medium, Green Low
        </p>
      </div>

      <div className="flex flex-wrap gap-3 text-sm">
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500"></span> High
        </span>
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-amber-500"></span> Medium
        </span>
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-emerald-500"></span> Low
        </span>
        <span className="text-slate-400 ml-2">{points.length} locations</span>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden" style={{ height: '520px' }}>
        <MapContainer
          center={INDIA_CENTER}
          zoom={DEFAULT_ZOOM}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {points.map((p) => (
            <CircleMarker
              key={p.id}
              center={[p.lat, p.lng]}
              radius={10}
              pathOptions={{
                color: riskColor(p.risk),
                fillColor: riskColor(p.risk),
                fillOpacity: 0.75,
              }}
            >
              <Popup>
                <div className="text-sm">
                  <div className="font-semibold">{p.name}</div>
                  <div className="text-slate-600">{p.id}</div>
                  <div>
                    {p.district}, {p.state}
                  </div>
                  <div>
                    Risk: <strong>{p.risk}</strong> ({p.score})
                  </div>
                  <div>Stage: {p.stage}</div>
                </div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
      </div>

      {points.length === 0 && (
        <p className="text-sm text-slate-400 text-center">
          No project coordinates found. Add latitude/longitude in database or match district names.
        </p>
      )}
    </div>
  )
}