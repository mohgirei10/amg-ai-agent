import Screen from '@/components/Screen'
import Row from '@/components/Row'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import { ArrowUpRight, Sparkles, Code2, PenLine, Search } from 'lucide-react'
import { agents } from '@/lib/data'
import Avatar from '@/components/ui/Avatar'
export default function Home() {
  return <Screen title="Good ideas start here." sub="Your personal space to think, make and move forward.">
    <Card dark className="relative overflow-hidden border-red-500/20 p-6"><div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-red-600/20 blur-2xl"/><Badge dark>YOUR AI WORKSPACE</Badge><h2 className="mt-5 max-w-[250px] text-2xl font-semibold leading-tight">What would you like to create today?</h2><p className="mt-2 max-w-[230px] text-xs leading-5 text-white/55">One thought can become your next big thing.</p><Button href="/chat" tone="light" className="mt-6">Start a chat <ArrowUpRight size={16}/></Button></Card>
    <div className="mt-4 grid grid-cols-3 gap-2">{[{href:"/chat?agent=research",label:"Research",Icon:Search},{href:"/chat?agent=coding",label:"Code",Icon:Code2},{href:"/chat?agent=writing",label:"Write",Icon:PenLine}].map(({href,label,Icon})=><a key={label} href={href} className="glass flex flex-col items-center gap-2 rounded-2xl px-2 py-3 text-[10px] font-medium text-silver transition hover:border-red-500/30 hover:text-white"><Icon size={17} className="text-accent"/>{label}</a>)}</div>
    <div className="flex items-center justify-between pt-3"><h2 className="text-sm font-semibold">Your workspace</h2><span className="text-[10px] text-muted">QUICK ACCESS</span></div>
    <div className="grid grid-cols-2 gap-3"><Card className="p-4"><Sparkles size={18}/><p className="mt-7 text-sm font-semibold">Memory</p><p className="mt-1 text-[10px] text-muted">Your context, kept close</p><a className="mt-4 inline-block text-xs underline underline-offset-4" href="/memory">Explore</a></Card><Card className="p-4"><ArrowUpRight size={18}/><p className="mt-7 text-sm font-semibold">Chat history</p><p className="mt-1 text-[10px] text-muted">Pick up where you left off</p><a className="mt-4 inline-block text-xs underline underline-offset-4" href="/history">View chats</a></Card></div>
    <div className="flex items-center justify-between pt-3"><h2 className="text-sm font-semibold">Meet your specialists</h2><a href="/agents" className="text-[10px] text-muted">View all ↗</a></div><div className="grid grid-cols-2 gap-2">{agents.slice(0,4).map((agent)=><a key={agent.id} href={`/agents/${agent.id}`} className="glass flex items-center gap-2 rounded-2xl p-3"><Avatar initials={agent.initials} size="sm"/><span className="min-w-0"><span className="block truncate text-[11px] font-semibold">{agent.name.replace(" Agent","")}</span><span className="mt-0.5 block truncate text-[9px] text-muted">{agent.role}</span></span></a>)}</div>
    <h2 className="pt-3 text-sm font-semibold">Explore more</h2><Row href="/agents" title="Meet your agents" sub="A specialist for every kind of work"/><Row href="/tools" title="Tools & workflows" sub="Research, writing and coding"/>
  </Screen>
}
