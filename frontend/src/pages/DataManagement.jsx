import { Database, Upload, FileSpreadsheet } from 'lucide-react'

export default function DataManagement() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Data Management</p>
        <h1 className="text-xl font-bold text-slate-800 mt-0.5">Project Data</h1>
        <p className="text-sm text-slate-500 mt-1">
          Upload and manage land acquisition project datasets (backend integration pending).
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-dashed border-slate-300 p-8 text-center shadow-sm">
          <Upload size={28} className="mx-auto text-slate-400 mb-3" />
          <p className="text-sm font-semibold text-slate-700">Upload CSV / Excel</p>
          <p className="text-xs text-slate-500 mt-1 mb-4">
            Project master data with stage, disputes, compensation fields
          </p>
          <button
            disabled
            className="px-4 py-2 rounded-lg bg-slate-100 text-slate-400 text-sm font-medium cursor-not-allowed"
          >
            Coming with backend
          </button>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <FileSpreadsheet size={18} className="text-brand" />
            <h3 className="text-sm font-semibold text-slate-700">Current demo data</h3>
          </div>
          <ul className="text-sm text-slate-600 space-y-2">
            <li className="flex justify-between border-b border-slate-100 pb-2">
              <span>Total projects (demo)</span>
              <span className="font-semibold">1,200</span>
            </li>
            <li className="flex justify-between border-b border-slate-100 pb-2">
              <span>High risk</span>
              <span className="font-semibold text-red-600">33</span>
            </li>
            <li className="flex justify-between border-b border-slate-100 pb-2">
              <span>Source</span>
              <span className="font-semibold">Synthetic (SIH prototype)</span>
            </li>
            <li className="flex justify-between">
              <span>Live DB</span>
              <span className="text-slate-400">Pending API</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex items-start gap-3">
        <Database size={20} className="text-slate-400 mt-0.5" />
        <div className="text-sm text-slate-600">
          <p className="font-medium text-slate-700">For your backend teammate</p>
          <p className="mt-1">
            Expose endpoints such as <code className="text-xs bg-slate-100 px-1 rounded">GET /projects</code>,{' '}
            <code className="text-xs bg-slate-100 px-1 rounded">POST /projects/upload</code> and frontend will
            switch from demo lists to live data.
          </p>
        </div>
      </div>
    </div>
  )
}
