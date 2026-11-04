export default function LoginGate({ message = 'Signing you in…' }) {
  return (
    <div className="fixed inset-0 z-[100] bg-[#000080] flex flex-col items-center justify-center text-white">
      <div className="w-12 h-12 border-4 border-white/30 border-t-[#FF9933] rounded-full animate-spin" />
      <p className="mt-5 text-sm font-medium tracking-wide">{message}</p>
      <p className="mt-1 text-[11px] text-blue-200">Loading dashboard</p>
    </div>
  )
}