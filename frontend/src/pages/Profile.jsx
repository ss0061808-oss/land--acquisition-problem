import { useState } from 'react'
import { User, Shield, Mail, BadgeCheck, KeyRound } from 'lucide-react'

const ROLE_LABEL = {
  admin: 'Administrator',
  project_officer: 'Project Officer',
  field_officer: 'Field Officer',
}

const ROLE_DESC = {
  admin: 'Full system access including data management, ML model, and project deletion.',
  project_officer: 'Can create and edit projects, run AI prediction, and view GIS / reports.',
  field_officer: 'Can view projects and submit stage / progress updates in the field.',
}

export default function Profile() {
  const name = localStorage.getItem('userName') || 'Officer'
  const role = localStorage.getItem('role') || 'field_officer'
  const username = localStorage.getItem('username') || '—'
  const [msg, setMsg] = useState('')

  const handlePasswordNote = (e) => {
    e.preventDefault()
    setMsg(
      'For demo accounts use printed passwords. Registered users can reset via Forgot password on the login page.'
    )
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Account</p>
        <h1 className="text-xl font-bold text-slate-900 mt-1">My Profile</h1>
        <p className="text-sm text-slate-500 mt-1">
          Official user profile for Land Acquisition Delay Predictive Analytics System
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="bg-slate-900 px-6 py-5 flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-amber-500 flex items-center justify-center text-xl font-bold text-slate-900">
            {name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white">{name}</h2>
            <p className="text-sm text-slate-300 flex items-center gap-1.5 mt-0.5">
              <Shield size={14} />
              {ROLE_LABEL[role] || role}
            </p>
          </div>
        </div>

        <div className="p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex gap-3 p-3 rounded-lg bg-slate-50 border border-slate-100">
              <User className="text-slate-500 shrink-0 mt-0.5" size={18} />
              <div>
                <p className="text-[11px] uppercase text-slate-400 font-semibold">Display name</p>
                <p className="text-sm font-medium text-slate-800 mt-0.5">{name}</p>
              </div>
            </div>
            <div className="flex gap-3 p-3 rounded-lg bg-slate-50 border border-slate-100">
              <Mail className="text-slate-500 shrink-0 mt-0.5" size={18} />
              <div>
                <p className="text-[11px] uppercase text-slate-400 font-semibold">Username / ID</p>
                <p className="text-sm font-medium text-slate-800 mt-0.5">{username}</p>
              </div>
            </div>
            <div className="flex gap-3 p-3 rounded-lg bg-slate-50 border border-slate-100 sm:col-span-2">
              <BadgeCheck className="text-slate-500 shrink-0 mt-0.5" size={18} />
              <div>
                <p className="text-[11px] uppercase text-slate-400 font-semibold">Role & privileges</p>
                <p className="text-sm font-medium text-slate-800 mt-0.5">{ROLE_LABEL[role]}</p>
                <p className="text-xs text-slate-500 mt-1">{ROLE_DESC[role]}</p>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-4">
            <div className="flex items-center gap-2 mb-2">
              <KeyRound size={16} className="text-slate-500" />
              <h3 className="text-sm font-semibold text-slate-800">Security</h3>
            </div>
            <p className="text-xs text-slate-500 mb-3">
              Password changes for self-registered accounts are handled on the public Forgot Password page.
            </p>
            <button
              type="button"
              onClick={handlePasswordNote}
              className="text-xs font-semibold border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 px-3 py-2 rounded-lg"
            >
              Password help
            </button>
            {msg && (
              <p className="mt-3 text-xs text-slate-600 bg-slate-50 border border-slate-100 rounded-lg p-3">
                {msg}
              </p>
            )}
          </div>

          <div className="text-[11px] text-slate-400 border-t border-slate-100 pt-3">
            System: LA Predict · SIH 2026 · Problem ID SIH26017 · Demo for decision support
          </div>
        </div>
      </div>
    </div>
  )
}