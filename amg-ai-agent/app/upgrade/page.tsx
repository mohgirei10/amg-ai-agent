'use client'
import { useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, Sparkles, ShieldCheck } from 'lucide-react'
import AppShell from '@/components/layout/AppShell'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import PlanOption from '@/components/ui/PlanOption'
export default function Upgrade() {
  const [plan, setPlan] = useState<'yearly' | 'weekly'>('yearly')
  return <AppShell dock={false}>
    <header className="mb-4 flex items-center justify-between"><Link href="/profile" aria-label="Back to profile" className="glass flex h-10 w-10 items-center justify-center rounded-full"><ChevronLeft size={20}/></Link><span className="text-[10px] font-semibold tracking-[.2em] text-muted">AMG MEMBERSHIP</span></header>
    <Card className="chrome-art relative flex min-h-[330px] flex-col justify-between overflow-hidden p-6 shadow-lift">
      <div className="absolute -right-10 top-10 h-52 w-52 rounded-full border border-white/60 bg-white/20 shadow-lift blur-[1px]"/><div className="relative"><Badge>✦ AI CREATOR</Badge><div className="mt-16"><h1 className="max-w-[250px] text-4xl font-semibold leading-[1.04] tracking-tight">More space to become.</h1><p className="mt-3 max-w-[230px] text-xs leading-5 text-neutral-700">A little more power for everything you want to make.</p></div></div><div className="relative flex items-center gap-2 text-[10px] font-medium text-neutral-700"><ShieldCheck size={14}/> Thoughtful tools. One simple membership.</div>
    </Card>
    <div className="mt-6"><div className="mb-3 flex items-center justify-between"><h2 className="text-sm font-semibold">Select your plan</h2><span className="text-[10px] text-muted">CANCEL ANYTIME</span></div>
      <div className="space-y-2"><PlanOption title="Yearly" price="$0.77 / week" detail="Billed annually" tag="SAVE 90%" selected={plan === 'yearly'} onSelect={() => setPlan('yearly')}/><PlanOption title="Weekly" price="$6.99 / week" detail="Billed weekly" selected={plan === 'weekly'} onSelect={() => setPlan('weekly')}/></div>
      <Button className="mt-5 w-full" onClick={() => undefined}>Subscribe <Sparkles size={15}/></Button>
      <p className="mt-3 text-center text-[10px] text-muted">Cancel anytime</p>
      <p className="mt-5 text-center text-[10px] leading-5 text-muted">UI preview only — no payment will be collected.<br/><a href="#terms" className="underline underline-offset-2">Terms of use</a> · <a href="#privacy" className="underline underline-offset-2">Privacy policy</a> · Purchases</p>
    </div>
  </AppShell>
}
