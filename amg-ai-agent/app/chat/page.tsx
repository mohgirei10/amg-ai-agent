import Chat from '@/components/Chat'
import { agents } from '@/lib/data'
export default function NewChat({ searchParams }: { searchParams: { agent?: string } }) {
  const a = agents.find((x) => x.id === searchParams.agent)
  return <Chat agentId={a?.id} title={a ? a.name : 'New chat'} />
}
