import Screen from '@/components/Screen'
import Row from '@/components/Row'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import { ArrowUpRight, Sparkles } from 'lucide-react'
export default function Home() {
  return <Screen title="Good ideas start here." sub="Your personal space to think, make and move forward.">
    <Card dark className="relative overflow-hidden p-6"><div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/10 blur-2xl"/><Badge dark>YOUR AI WORKSPACE</Badge><h2 className="mt-5 max-w-[250px] text-2xl font-semibold leading-tight">What would you like to create today?</h2><p className="mt-2 max-w-[230px] text-xs leading-5 text-white/55">One thought can become your next big thing.</p><Button href="/chat" tone="light" className="mt-6">Start a chat <ArrowUpRight size={16}/></Button></Card>
    <div className="flex items-center justify-between pt-3"><h2 className="text-sm font-semibold">Your workspace</h2><span className="text-[10px] text-muted">QUICK ACCESS</span></div>
    <div className="grid grid-cols-2 gap-3"><Card className="p-4"><Sparkles size={18}/><p className="mt-7 text-sm font-semibold">Memory</p><p className="mt-1 text-[10px] text-muted">Your context, kept close</p><a className="mt-4 inline-block text-xs underline underline-offset-4" href="/memory">Explore</a></Card><Card className="p-4"><ArrowUpRight size={18}/><p className="mt-7 text-sm font-semibold">Chat history</p><p className="mt-1 text-[10px] text-muted">Pick up where you left off</p><a className="mt-4 inline-block text-xs underline underline-offset-4" href="/history">View chats</a></Card></div>
    <h2 className="pt-3 text-sm font-semibold">Explore more</h2><Row href="/agents" title="Meet your agents" sub="A specialist for every kind of work"/><Row href="/tools" title="Tools & workflows" sub="Research, writing and coding"/>
  </Screen>
}
