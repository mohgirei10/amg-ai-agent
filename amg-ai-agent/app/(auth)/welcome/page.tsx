import Link from 'next/link'
export default function Welcome() {
  return <div className="space-y-5"><p className="text-[10px] font-semibold tracking-[.2em] text-muted">WELCOME BACK</p><h1 className="text-4xl font-semibold leading-tight">AMG AI Agent</h1><p className="text-sm leading-6 text-muted">Research, code and write with agents that remember how you work.</p><Link href="/register" className="block rounded-full bg-black py-4 text-center text-sm font-semibold text-white">Create account</Link><Link href="/login" className="block rounded-full border border-black/15 py-4 text-center text-sm font-semibold">Log in</Link></div>
}
