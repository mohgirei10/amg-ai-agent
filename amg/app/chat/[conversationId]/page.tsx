import Chat from '@/components/Chat'
import { conversations } from '@/lib/data'
export default function Conversation({ params }: { params: { conversationId: string } }) {
  const c = conversations.find((x) => x.id === params.conversationId)
  return <Chat agentId={c?.agent} title={c?.title ?? 'Chat'} conversationId={params.conversationId} />
}
