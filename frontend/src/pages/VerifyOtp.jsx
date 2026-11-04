import { useState, useEffect } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { ShieldCheck } from 'lucide-react'

export default function VerifyOtp() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const email = params.get('email') || ''
  const phone = params.get('phone') || ''
  const next = params.get('next') || '/login/officer'
  const purpose = params.get('purpose') || 'register'

  const [otp, setOtp] = useState('')
  const [error, setError] = useState('')
  const [timer, setTimer] = useState(60)
  const [demoOtp, setDemoOtp] = useState('')

  const generateOtp = () => {
    const code = String(Math.floor(100000 + Math.random() * 900000))
    sessionStorage.setItem('la_otp', code)
    sessionStorage.setItem('la_otp_exp', String(Date.now() + 5 * 60 * 1000))
    setDemoOtp(code)
    setTimer(60)
  }

  useEffect(() => {
    generateOtp()
  }, [])

  useEffect(() => {
    if (timer <= 0) return
    const t = setTimeout(() => setTimer((x) => x - 1), 1000)
    return () => clearTimeout(t)
  }, [timer])

  const handleVerify = (e) => {
    e.preventDefault()
    setError('')
    const expected = sessionStorage.getItem('la_otp')
    const exp = Number(sessionStorage.getItem('la_otp_exp') || 0)
    if (Date.now() > exp) {
      setError('OTP expired. Please resend.')
      return
    }
    if (otp.trim() !== expected) {
      setError('Invalid OTP. Check the code and try again.')
      return
    }
    sessionStorage.setItem('la_otp_verified', 'true')
    sessionStorage.removeItem('la_otp')
    const pending = sessionStorage.getItem('la_pending_user')
    if (pending && purpose === 'register') {
      try {
        const user = JSON.parse(pending)
        const users = JSON.parse(localStorage.getItem('la_users') || '{}')
        const key = (user.username || '').toLowerCase()
        if (key) {
          users[key] = {
            password: user.password,
            role: user.role,
            name: user.name,
            email: user.email,
            phone: user.phone,
            verified: true,
          }
          localStorage.setItem('la_users', JSON.stringify(users))
        }
        sessionStorage.removeItem('la_pending_user')
      } catch (_) {}
    }
    navigate(next, { replace: true })
  }

  return (
    <div className="min-h-screen bg-[#f0f0f0] flex flex-col">
      <div className="bg-[#000080] text-white text-[11px] px-3 py-1.5 text-center">
        भारत सरकार · Government of India · OTP Verification
      </div>
      <div className="h-[6px] flex">
        <div className="flex-1 bg-[#FF9933]" />
        <div className="flex-1 bg-white" />
        <div className="flex-1 bg-[#138808]" />
      </div>

      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white border border-slate-300 rounded shadow-sm overflow-hidden">
          <div className="bg-[#000080] text-white px-5 py-4 flex items-center gap-3">
            <ShieldCheck size={22} />
            <div>
              <h1 className="font-bold text-sm">OTP Verification / ओटीपी सत्यापन</h1>
              <p className="text-[11px] text-blue-100">Confirm email & mobile before continuing</p>
            </div>
          </div>

          <div className="p-5 space-y-4">
            <div className="text-xs text-slate-600 space-y-1 bg-slate-50 border border-slate-200 rounded p-3">
              {email && <p>Email: <b>{email}</b></p>}
              {phone && <p>Mobile: <b>{phone}</b></p>}
              <p className="text-slate-500 mt-1">
                A 6-digit OTP has been generated. In production this is sent by SMS/Email gateway.
              </p>
            </div>

            <div className="bg-[#fff8e7] border border-[#FF9933]/50 rounded p-3 text-xs">
              <p className="font-bold text-[#000080]">Demo OTP (evaluation)</p>
              <p className="text-2xl font-mono font-bold tracking-widest text-slate-900 mt-1">{demoOtp}</p>
              <p className="text-slate-500 mt-1">
                Shown on screen because SMS/Email gateway is not linked in this prototype.
              </p>
            </div>

            <form onSubmit={handleVerify} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-600">Enter 6-digit OTP</label>
                <input
                  inputMode="numeric"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  className="mt-1 w-full border border-slate-300 rounded px-3 py-3 text-center text-lg tracking-[0.4em] font-mono"
                  placeholder="••••••"
                  required
                />
              </div>
              {error && (
                <div className="text-sm text-red-700 bg-red-50 border border-red-100 rounded px-3 py-2">{error}</div>
              )}
              <button
                type="submit"
                className="w-full bg-[#000080] hover:bg-[#000066] text-white font-semibold py-2.5 rounded text-sm"
              >
                Verify & Continue
              </button>
            </form>

            <div className="flex items-center justify-between text-xs">
              <button
                type="button"
                disabled={timer > 0}
                onClick={generateOtp}
                className={`font-semibold ${timer > 0 ? 'text-slate-400' : 'text-[#000080] hover:underline'}`}
              >
                {timer > 0 ? `Resend in ${timer}s` : 'Resend OTP'}
              </button>
              <Link to="/" className="text-slate-500 hover:underline">
                ← Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}