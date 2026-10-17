export default function Placeholder({ title, desc }) {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-slate-800">{title}</h1>
        <p className="text-sm text-slate-500 mt-1">{desc}</p>
      </div>
      <div className="bg-white rounded-xl border border-dashed border-slate-300 p-12 text-center">
        <p className="text-slate-400 text-sm">This module is under development for SIH 2026.</p>
        <p className="text-slate-400 text-xs mt-1">Will be connected to live data and AI backend.</p>
      </div>
    </div>
  )
}
