import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="text-center">
        <p className="text-6xl font-bold text-indigo-600">404</p>
        <h1 className="text-xl font-semibold text-slate-800 mt-3">Page not found</h1>
        <p className="text-sm text-slate-500 mt-2">This page does not exist.</p>
        <div className="mt-6 flex gap-3 justify-center">
          <Link to="/" className="px-4 py-2 border rounded-lg text-sm">Website</Link>
          <Link to="/dashboard" className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold">
            Dashboard
          </Link>
        </div>
      </div>
    </div>
  )
}