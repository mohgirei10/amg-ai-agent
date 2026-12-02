'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
type Props = { title: string; sub: string; fields: [string, string][]; cta: string; next: string; links: [string, string][] }
export default function AuthForm({ title, sub, fields, cta, next, links }: Props) {
  const router = useRouter()
  return <form onSubmit={(event) => { event.preventDefault(); router.push(next) }} className="space-y-4">
    <h1 className="text-3xl font-semibold tracking-tight">{title}</h1><p className="text-sm text-muted">{sub}</p>
    {fields.map(([label, type]) => <label key={label} className="block text-xs font-semibold">{label}<input type={type} required autoComplete={type === 'password' ? 'current-password' : type} className="mt-2 w-full rounded-2xl border border-white/15 bg-white/[.05] text-white placeholder:text-neutral-500 px-4 py-4 text-sm font-normal outline-none focus:border-accent" /></label>)}
    <button className="w-full rounded-full bg-accent py-4 text-sm font-semibold text-white transition hover:bg-red-700">{cta}</button>
    <div className="flex flex-wrap justify-between gap-3 text-xs text-muted">{links.map(([text, href]) => <Link key={href} href={href} className="underline underline-offset-4">{text}</Link>)}</div>
  </form>
}
