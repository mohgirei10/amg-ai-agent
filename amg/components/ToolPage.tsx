import Screen from '@/components/Screen'
import Row from '@/components/Row'
import { tools, findAgent } from '@/lib/data'

export default function ToolPage({ id }: { id: string }) {
  const tool = tools.find((item) => item.id === id)
  if (!tool) return <Screen title="Tool not found" back="/tools" />
  const agent = findAgent(tool.agent)
  return (
    <Screen title={tool.name} sub={tool.blurb} back="/tools">
      <Row
        href={`/chat?agent=${agent?.id ?? tool.agent}`}
        title={`Launch with ${agent?.name ?? tool.name}`}
        sub="Opens a dedicated session with this specialist core"
      />
    </Screen>
  )
}
