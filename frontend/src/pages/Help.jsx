import { Link } from 'react-router-dom'
import { BookOpen, Brain, FolderKanban, Bell, Shield, Lightbulb, Map } from 'lucide-react'

const steps = [
  { icon: FolderKanban, title: 'Projects', text: 'Search and filter land acquisition projects by state, stage, or risk.' },
  { icon: Brain, title: 'AI Prediction', text: 'Enter parameters, run delay risk analysis, download report.' },
  { icon: Bell, title: 'Notifications', text: 'Bell icon shows high-risk and operational alerts.' },
  { icon: Map, title: 'GIS & Analytics', text: 'Geographic risk views and charts for decisions.' },
  { icon: Lightbulb, title: 'Recommendations', text: 'Prioritised actions by factor and department.' },
  { icon: Shield, title: 'Roles', text: 'Admin: Data + ML. User: operational pages only.' },
]

export default function Help() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Support</p>
        <h1 className="text-xl font-bold text-slate-800 mt-1 flex items-center gap-2">
          <BookOpen size={22} className="text-indigo-600" />
          Help & Guide
        </h1>
        <p className="text-sm text-slate-500 mt-1">LA Predict · SIH 2026 · SIH26017</p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <h2 className="text-sm font-semibold text-slate-800 mb-2">About</h2>
        <p className="text-sm text-slate-600">
          Early detection of land acquisition delays under RFCTLARR Act 2013 — dashboard,
          risk scoring, and recommended interventions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {steps.map(({ icon: Icon, title, text }) => (
          <div key={title} className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center">
                <Icon size={16} className="text-indigo-600" />
              </div>
              <h3 className="text-sm font-semibold text-slate-800">{title}</h3>
            </div>
            <p className="text-xs text-slate-500">{text}</p>
          </div>
        ))}
      </div>

      <Link to="/dashboard" className="text-sm text-indigo-600 font-semibold hover:underline">
        ← Back to Dashboard
      </Link>
    </div>
  )
}