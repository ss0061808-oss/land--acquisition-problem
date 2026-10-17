import { Link } from 'react-router-dom'
import {
  Shield,
  FolderKanban,
  ClipboardList,
  Brain,
  Map,
  BarChart3,
  ArrowRight,
  Building2,
} from 'lucide-react'

const roles = [
  {
    title: 'Administrator',
    desc: 'System control, data management, ML model, full project lifecycle including delete.',
    login: '/login/admin',
    register: '/register/admin',
    color: 'bg-slate-900 hover:bg-slate-800',
    icon: Shield,
  },
  {
    title: 'Project Officer',
    desc: 'Register new land acquisition projects, run delay prediction, monitor GIS risk.',
    login: '/login/officer',
    register: '/register/officer',
    color: 'bg-blue-900 hover:bg-blue-800',
    icon: FolderKanban,
  },
  {
    title: 'Field Officer',
    desc: 'Submit stage progress and field updates; view assigned recommendations.',
    login: '/login/field',
    register: '/register/field',
    color: 'bg-amber-800 hover:bg-amber-700',
    icon: ClipboardList,
  },
]

export default function Landing() {
  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {/* Top government bar */}
      <div className="bg-slate-900 text-slate-200 text-[11px]">
        <div className="max-w-6xl mx-auto px-4 py-1.5 flex flex-wrap items-center justify-between gap-2">
          <span>Government Decision Support · Land Acquisition Monitoring</span>
          <span>SIH 2026 · Problem Statement SIH26017</span>
        </div>
      </div>

      {/* Tricolor strip */}
      <div className="h-1.5 flex">
        <div className="flex-1 bg-orange-500" />
        <div className="flex-1 bg-white border-y border-slate-200" />
        <div className="flex-1 bg-green-700" />
      </div>

      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center border-2 border-amber-500">
            <Building2 className="w-6 h-6 text-amber-400" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
              Predictive Analytics System
            </div>
            <h1 className="text-lg sm:text-xl font-bold text-slate-900 leading-tight">
              Land Acquisition Delay Predictor
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Early warning support under RFCTLARR Act, 2013 · Demo portal for SIH
            </p>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="max-w-6xl mx-auto px-4 py-10">
          <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 shadow-sm">
            <p className="text-xs font-bold text-blue-900 uppercase tracking-wider mb-2">
              Official portal access
            </p>
            <h2 className="text-2xl font-bold text-slate-900 max-w-2xl">
              Role-based monitoring of land acquisition delays
            </h2>
            <p className="mt-3 text-sm text-slate-600 max-w-2xl leading-relaxed">
              This system assists officers in identifying high-risk land acquisition cases,
              recommending interventions, and tracking stage-wise progress. Select your
              designated role to continue. Unauthorized access is prohibited.
            </p>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
              {roles.map((r) => {
                const Icon = r.icon
                return (
                  <div
                    key={r.title}
                    className="border border-slate-200 rounded-lg p-5 bg-slate-50 flex flex-col"
                  >
                    <div className="w-10 h-10 rounded bg-white border border-slate-200 flex items-center justify-center mb-3">
                      <Icon className="w-5 h-5 text-slate-800" />
                    </div>
                    <h3 className="font-bold text-slate-900 text-sm">{r.title}</h3>
                    <p className="text-xs text-slate-600 mt-2 flex-1 leading-relaxed">{r.desc}</p>
                    <div className="mt-4 space-y-2">
                      <Link
                        to={r.login}
                        className={`${r.color} text-white text-sm font-semibold py-2.5 rounded text-center flex items-center justify-center gap-1`}
                      >
                        Secure Login <ArrowRight size={14} />
                      </Link>
                      <Link
                        to={r.register}
                        className="block text-center text-xs font-medium text-blue-900 hover:underline py-1"
                      >
                        Register new {r.title.toLowerCase()} account
                      </Link>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="mt-6 border border-slate-200 bg-slate-50 rounded p-4 text-xs text-slate-600">
              <p className="font-bold text-slate-800 mb-1">Demo credentials (evaluation only)</p>
              <p>Administrator — admin / admin123</p>
              <p>Project Officer — officer / officer123</p>
              <p>Field Officer — field / field123</p>
            </div>
          </div>
        </section>

        <section className="border-t border-slate-200 bg-white">
          <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex gap-3">
              <Brain className="text-blue-900 shrink-0" size={22} />
              <div>
                <p className="text-sm font-bold text-slate-900">AI-based risk scoring</p>
                <p className="text-xs text-slate-500 mt-1">
                  Delay probability and factor importance for each project.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <Map className="text-blue-900 shrink-0" size={22} />
              <div>
                <p className="text-sm font-bold text-slate-900">Geographic risk view</p>
                <p className="text-xs text-slate-500 mt-1">
                  State-wise distribution of high-risk acquisition cases.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <BarChart3 className="text-blue-900 shrink-0" size={22} />
              <div>
                <p className="text-sm font-bold text-slate-900">Executive dashboard</p>
                <p className="text-xs text-slate-500 mt-1">
                  Critical alerts and priority intervention queue for officers.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 text-slate-400 text-xs">
        <div className="max-w-6xl mx-auto px-4 py-5 flex flex-col sm:flex-row sm:justify-between gap-2">
          <p>© SIH 2026 · Team ZENFLUX · Land Acquisition Delay Predictive Analytics</p>
          <p>For demonstration / evaluation · Not a live production government deployment</p>
        </div>
      </footer>
    </div>
  )
}