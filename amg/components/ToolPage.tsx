import Screen from '@/components/Screen'
import Row from '@/components/Row'
import { tools } from '@/lib/data'
export default function ToolPage({ id }: { id: string }) {
  const tool = tools.find((item) => item.id === id)
  if (!tool) return <Screen title="Tool not found" back="/tools" />
  return <Screen title={tool.name} sub={tool.blurb} back="/tools"><Row href={`/chat?agent=${tool.agent}`} title={`Start with the ${tool.name} agent`} sub="Opens a new conversation" /></Screen>
}
