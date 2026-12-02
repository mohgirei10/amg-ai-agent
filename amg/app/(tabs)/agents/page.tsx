import Screen from '@/components/Screen'
import Row from '@/components/Row'
import { agents } from '@/lib/data'
import Avatar from '@/components/ui/Avatar'
import Card from '@/components/ui/Card'
export default function Agents() {
  return <Screen title="Your agents" sub="Different minds for different moments.">
    {agents.map((agent) => <a key={agent.id} href={`/agents/${agent.id}`} className="block"><Card className="flex items-center gap-4 p-4"><Avatar initials={agent.initials} size="md"/><span className="min-w-0 flex-1"><span className="block text-sm font-semibold">{agent.name}</span><span className="mt-1 block truncate text-xs text-muted">{agent.role}</span></span><span className="text-muted">↗</span></Card></a>)}
  </Screen>
}
