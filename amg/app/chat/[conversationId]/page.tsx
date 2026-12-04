import Chat from '@/components/Chat'
import { conversations, findAgent } from '@/lib/data'

export default function Conversation({ params }: { params: { conversationId: string } }) {
  const c = conversations.find((x) => x.id === params.conversationId)
  const resolvedAgent = findAgent(c?.agent)
  return (
    <Chat
      agentId={resolvedAgent?.id ?? c?.agent}
      title={c?.title ?? 'Chat'}
      conversationId={params.conversationId}
    />
  )
}
