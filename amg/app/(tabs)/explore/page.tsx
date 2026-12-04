import Screen from '@/components/Screen'
import Row from '@/components/Row'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import { tools } from '@/lib/data'
export default function Explore() {
  return <Screen title="Explore" sub="A collection of focused tools to help you do your best work.">
    <Card className="chrome-art overflow-hidden p-6"><Badge>THE TOOLKIT</Badge><h2 className="mt-16 max-w-[220px] text-2xl font-semibold">Make room for your next idea.</h2><p className="mt-2 text-xs text-neutral-700">Thoughtful tools. Clear outcomes.</p></Card>
    {tools.map((tool) => <Row key={tool.id} href={`/tools/${tool.id}`} title={tool.name} sub={tool.blurb}/>)}
  </Screen>
}
