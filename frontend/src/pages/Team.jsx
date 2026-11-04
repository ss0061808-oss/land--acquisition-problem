import { Link } from 'react-router-dom'
import { ArrowLeft, Github, Linkedin, Mail } from 'lucide-react'

const MEMBERS = [
  {
    id: 1,
    name: 'Shikha Singh',
    role: 'Team Lead',
    work: 'Architecture · Coordination · Demo',
    email: 'shikhasingh041105@gmail.com',
    github: '',
    linkedin: '',
  },
  {
    id: 2,
    name: 'Sandeep Kushwaha',
    role: 'Frontend Developer',
    work: 'React UI · Role-based portal · Dashboard',
    email: 'kushsandeep@gmail.com',
    github: '',
    linkedin: '',
  },
  {
    id: 3,
    name: 'Satyam Singh',
    role: 'Backend Developer',
    work: 'FastAPI · Auth · Projects API',
    email: 'ss0061808@gmail.com',
    github: '',
    linkedin: '',
  },
  {
    id: 4,
    name: 'Vishnu Soni',
    role: 'ML Engineer',
    work: 'Delay prediction model · Features · Evaluation',
    email: 'vishnusoni2027@gmail.com',
    github: '',
    linkedin: '',
  },
  {
    id: 5,
    name: 'Divyanshi Khare',
    role: 'Data & GIS',
    work: 'Dataset · Geographic risk · Analytics',
    email: 'divyanshikhare2009@gmail.com',
    github: '',
    linkedin: '',
  },
  {
    id: 6,
    name: 'Shoumya Vishwakarma',
    role: 'Documentation & Testing',
    work: 'PPT · README · Test cases · Pitch',
    email: 'shoumyavishwakarma2312@gmail.com',
    github: '',
    linkedin: '',
  },
]

function initials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('')
}

export default function Team() {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true'

  return (
    <div className={isLoggedIn ? 'space-y-6' : 'min-h-screen bg-slate-100 flex flex-col'}>
      {!isLoggedIn && (
        <>
          <div className="bg-[#000080] text-white text-[11px] px-3 py-1.5 text-center">
            Team ZENFLUX · SIH 2026 · SIH26017
          </div>
          <div className="h-1.5 flex">
            <div className="flex-1 bg-[#FF9933]" />
            <div className="flex-1 bg-white" />
            <div className="flex-1 bg-[#138808]" />
          </div>
        </>
      )}

      <div className={isLoggedIn ? '' : 'flex-1 max-w-5xl mx-auto w-full px-4 py-8'}>
        {!isLoggedIn && (
          <Link to="/" className="inline-flex items-center gap-1 text-sm text-[#000080] font-semibold mb-4">
            <ArrowLeft size={16} /> Home
          </Link>
        )}

        <div className="mb-6">
          <p className="text-xs font-bold text-[#000080] uppercase tracking-wider">
            Smart India Hackathon 2026
          </p>
          <h1 className="text-xl font-bold text-slate-900 mt-1">Project team — 6 members</h1>
          <p className="text-sm text-slate-500 mt-1">
            Land Acquisition Delay Predictor · SIH26017 · Team ZENFLUX
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {MEMBERS.map((m) => (
            <div key={m.id} className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm flex flex-col">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-full bg-[#000080] text-amber-400 flex items-center justify-center text-sm font-bold shrink-0 border-2 border-[#FF9933]">
                  {initials(m.name)}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-slate-900 truncate">{m.name}</p>
                  <p className="text-xs font-semibold text-[#000080] mt-0.5">{m.role}</p>
                </div>
              </div>
              <p className="text-xs text-slate-600 mt-3 flex-1 leading-relaxed">{m.work}</p>
              <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-3 text-slate-500">
                {m.email && (
                  <a href={`mailto:${m.email}`} className="inline-flex items-center gap-1 text-[11px] hover:text-[#000080]">
                    <Mail size={12} /> Email
                  </a>
                )}
                {m.github && (
                  <a href={m.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[11px] hover:text-[#000080]">
                    <Github size={12} /> GitHub
                  </a>
                )}
                {m.linkedin && (
                  <a href={m.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[11px] hover:text-[#000080]">
                    <Linkedin size={12} /> LinkedIn
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}