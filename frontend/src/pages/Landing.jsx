import { Link } from 'react-router-dom'
import { Building2, Brain, Map, BarChart3, ArrowRight } from 'lucide-react'

export default function Landing() {
  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <div className="bg-[#000080] text-white text-[11px]">
        <div className="max-w-6xl mx-auto px-4 py-1.5 flex flex-wrap justify-between gap-2">
          <span>भारत सरकार · Government of India</span>
          <span>SIH 2026 · SIH26017</span>
        </div>
      </div>
      <div className="h-1.5 flex">
        <div className="flex-1 bg-[#FF9933]" />
        <div className="flex-1 bg-white" />
        <div className="flex-1 bg-[#138808]" />
      </div>

      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-[#000080] flex items-center justify-center border-2 border-[#FF9933]">
            <Building2 className="w-6 h-6 text-amber-400" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#000080]">Land Acquisition Delay Predictor</h1>
            <p className="text-xs text-slate-500">RFCTLARR Act, 2013 · SIH demo</p>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto px-4 py-10 w-full">
        <div className="bg-white border border-slate-200 rounded-lg p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">Portal access</h2>
          <p className="mt-2 text-sm text-slate-600">
            Ek login page — Administrator, Project Officer, Field Officer sab.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 bg-[#000080] text-white text-sm font-semibold px-6 py-3 rounded-lg"
            >
              Secure Login <ArrowRight size={16} />
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center border border-slate-300 text-sm font-semibold px-6 py-3 rounded-lg"
            >
              Create account
            </Link>
          </div>

          <div className="mt-8 grid md:grid-cols-3 gap-4">
            <div className="border rounded-lg p-4 bg-slate-50">
              <p className="font-bold text-sm">Administrator</p>
              <p className="text-xs text-slate-600 mt-1">Full access, data, ML</p>
            </div>
            <div className="border rounded-lg p-4 bg-slate-50">
              <p className="font-bold text-sm">Project Officer</p>
              <p className="text-xs text-slate-600 mt-1">Projects + prediction</p>
            </div>
            <div className="border rounded-lg p-4 bg-slate-50">
              <p className="font-bold text-sm">Field Officer</p>
              <p className="text-xs text-slate-600 mt-1">Progress updates</p>
            </div>
          </div>

          <p className="mt-6 text-xs text-slate-500">
            Demo: admin/admin123 · officer/officer123 · field/field123
          </p>
        </div>

        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="flex gap-3">
            <Brain className="text-[#000080]" size={22} />
            <div>
              <p className="text-sm font-bold">AI risk scoring</p>
              <p className="text-xs text-slate-500">Delay probability</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Map className="text-[#000080]" size={22} />
            <div>
              <p className="text-sm font-bold">Geographic view</p>
              <p className="text-xs text-slate-500">State-wise risk</p>
            </div>
          </div>
          <div className="flex gap-3">
            <BarChart3 className="text-[#000080]" size={22} />
            <div>
              <p className="text-sm font-bold">Dashboard</p>
              <p className="text-xs text-slate-500">Alerts & queue</p>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-[#000080] text-slate-300 text-xs py-4">
        <div className="max-w-6xl mx-auto px-4">SIH 2026 · Team ZENFLUX</div>
      </footer>
    </div>
  )
}