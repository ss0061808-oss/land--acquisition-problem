import { Link } from 'react-router-dom'
import { Activity, Shield, Brain, Map, BarChart3, ArrowRight } from 'lucide-react'

const features = [
  {
    icon: Brain,
    title: 'AI Risk Prediction',
    desc: 'Early warning for land acquisition delays using project indicators and ML scoring.',
  },
  {
    icon: Map,
    title: 'GIS Intelligence',
    desc: 'State-wise risk views to prioritise high-delay districts and corridors.',
  },
  {
    icon: BarChart3,
    title: 'Executive Dashboard',
    desc: 'Portfolio metrics, high-risk alerts and intervention recommendations.',
  },
  {
    icon: Shield,
    title: 'Decision Support',
    desc: 'Role-based access for field users and administrators.',
  },
]

export default function Landing() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top bar */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-bold text-slate-800 text-sm">LA Predict</div>
              <div className="text-[11px] text-slate-400">SIH 2026 · SIH26017</div>
            </div>
          </div>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            Login
            <ArrowRight size={16} />
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 py-16 md:py-24">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-3">
            Government Decision Support System
          </p>
          <h1 className="text-3xl md:text-5xl font-bold text-slate-900 leading-tight">
            Land Acquisition Delay{' '}
            <span className="text-indigo-600">Predictive Analytics</span>
          </h1>
          <p className="mt-5 text-base md:text-lg text-slate-600 leading-relaxed">
            AI-powered early warning and intervention workflow for projects under the
            RFCTLARR Act 2013 — detect delay risk, prioritise actions, and support
            district and state monitoring.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              Login to Dashboard
              <ArrowRight size={18} />
            </Link>
            <a
              href="#features"
              className="inline-flex items-center gap-2 border border-slate-300 text-slate-700 hover:bg-white font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              View Features
            </a>
          </div>
          <p className="mt-4 text-xs text-slate-400">
            Demo access: Admin (admin / admin123) · User (user / user123)
          </p>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-white border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-14">
          <h2 className="text-xl font-bold text-slate-800 mb-8">Platform capabilities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-xl border border-slate-200 p-5 bg-slate-50/50 hover:bg-white hover:shadow-sm transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center mb-3">
                  <Icon size={20} className="text-indigo-600" />
                </div>
                <h3 className="text-sm font-semibold text-slate-800">{title}</h3>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-4 py-14">
        <div className="rounded-2xl bg-indigo-600 text-white p-8 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h2 className="text-xl font-bold">Ready to monitor acquisition risk?</h2>
            <p className="text-indigo-100 text-sm mt-2">
              Sign in as Admin or Field User to open the executive dashboard.
            </p>
          </div>
          <Link
            to="/login"
            className="inline-flex items-center justify-center gap-2 bg-white text-indigo-700 font-semibold px-6 py-3 rounded-lg hover:bg-indigo-50 transition-colors shrink-0"
          >
            Go to Login
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <footer className="border-t border-slate-200 py-6">
        <div className="max-w-6xl mx-auto px-4 text-center text-xs text-slate-400">
          LA Predict · Smart India Hackathon 2026 · Prototype for demonstration
        </div>
      </footer>
    </div>
  )
}
