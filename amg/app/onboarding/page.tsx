import Link from 'next/link'
import AppShell from '@/components/layout/AppShell'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import { Sparkles } from 'lucide-react'
export default function Onboarding() {
  return <AppShell dock={false}><Card dark className="flex min-h-[78vh] flex-col justify-between overflow-hidden p-7"><div><Badge dark>WELCOME TO AMG</Badge><div className="my-14 flex h-36 items-center justify-center"><div className="chrome-art flex h-32 w-32 items-center justify-center rounded-[38px] shadow-lift"><Sparkles size={42} className="text-neutral-700"/></div></div><h1 className="text-4xl font-semibold leading-[1.08] text-accent tracking-tight">Agents that work the way you do.</h1><p className="mt-4 max-w-xs text-sm leading-6 text-white">
    Research, coding and writing help, with memory that carries across every chat.</p></div><div className="space-y-3"><Button href="/onboarding/permissions" tone="light" className="w-full bg-[#d40000] text-white">Get started</Button><Link href="/welcome" className="block py-2 text-center text-xs text-white/55">I already have an account</Link></div></Card></AppShell>
}
