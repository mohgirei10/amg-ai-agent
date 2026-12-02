import { notFound } from 'next/navigation'
import Link from 'next/link'
import { BadgeCheck, ChevronLeft, MessageCircle, Sparkles, Play, Mail, Plus, LockKeyhole } from 'lucide-react'
import { agents } from '@/lib/data'
import AppShell from '@/components/layout/AppShell'
import Avatar from '@/components/ui/Avatar'
import StatPair from '@/components/ui/StatPair'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
export default function Agent({ params }: { params: { agentId: string } }) {
  const agent = agents.find((item) => item.id === params.agentId)
  if (!agent) notFound()
  return <AppShell>
    <header className="mb-4 flex items-center justify-between"><Link href="/agents" aria-label="Back to agents" className="glass flex h-10 w-10 items-center justify-center rounded-full"><ChevronLeft size={20}/></Link><Badge>AI CREATOR</Badge></header>
    <Card dark className="relative overflow-hidden px-5 pb-5 pt-6">
      <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full bg-white/10 blur-3xl"/>
      <div className="relative flex items-center justify-between"><StatPair chats={agent.chats} memories={agent.memories}/><Avatar initials={agent.initials}/><div className="w-[76px] text-right"><p className="text-xl font-semibold">24/7</p><p className="text-[10px] text-white/50">Available</p></div></div>
      <div className="mt-5 text-center"><h1 className="inline-flex items-center gap-1.5 text-xl font-semibold">{agent.name}<BadgeCheck size={16} className="fill-white text-black"/></h1><p className="mt-1 text-xs text-white/50">{agent.role}</p><p className="mx-auto mt-3 max-w-[270px] text-xs leading-5 text-white/70">{agent.bio}</p></div>
      <div className="mt-5 grid grid-cols-2 gap-2"><Button href={`/chat?agent=${agent.id}`} tone="outline" className="border-white/25 bg-white/5 text-white"><MessageCircle size={15}/> Chat</Button><Button href="/memory" tone="light"><Sparkles size={15}/> Remember</Button></div>
    </Card>
    <div className="mt-4 grid grid-cols-2 gap-3">
      <Card className="flex min-h-[178px] flex-col justify-between p-4"><div><Badge>YOUR SPACE</Badge><h2 className="mt-3 text-sm font-semibold">A mind that remembers.</h2><p className="mt-1 text-[10px] leading-4 text-muted">Keep the context that makes every conversation better.</p></div><Button href="/memory" className="min-h-9 w-full px-3 text-[10px]">View memory <Plus size={13}/></Button></Card>
      <Card className="chrome-art relative flex min-h-[178px] flex-col items-center justify-center overflow-hidden p-3 text-center"><div className="absolute h-24 w-24 rotate-12 rounded-[28px] border border-white/70 bg-gradient-to-br from-white/80 via-neutral-400/60 to-white/90 shadow-lift backdrop-blur-sm"/><div className="relative mt-20 rounded-full bg-black px-3 py-1 text-[9px] font-semibold text-white"><Play size={9} className="mr-1 inline fill-white"/> 02:24</div></Card>
      <Card dark className="col-span-2 flex items-center justify-between gap-4 overflow-hidden p-5"><div><Badge dark>THE BEST EXPERIENCE</Badge><h2 className="mt-3 text-lg font-semibold">Go Pro. Think bigger.</h2><p className="mt-1 max-w-[205px] text-[10px] leading-4 text-white/55">Unlock more room for ideas, memory and momentum.</p><Link href="/upgrade" className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[10px] font-semibold text-black">Upgrade now <LockKeyhole size={12}/></Link></div><div className="flex h-20 w-20 shrink-0 rotate-6 items-center justify-center rounded-[25px] bg-chrome shadow-lift"><Sparkles size={28} className="text-neutral-700"/></div></Card>
    </div>
    <nav aria-label="Agent shortcuts" className="glass fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full p-2 shadow-lift"><Link aria-label="Agent highlights" href={`/chat?agent=${agent.id}`} className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white"><Sparkles size={17}/></Link><Link aria-label="Messages" href={`/chat?agent=${agent.id}`} className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-500"><Mail size={18}/></Link><Link aria-label="Remember" href="/memory" className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-500"><Plus size={20}/></Link><Link aria-label="Chat" href={`/chat?agent=${agent.id}`} className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-500"><Play size={17}/></Link></nav>
  </AppShell>
}
