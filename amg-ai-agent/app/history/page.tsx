import Screen from '@/components/Screen'
import Row from '@/components/Row'
import { conversations } from '@/lib/data'
export default function History() { return <Screen title="Chat history" sub="Your recent conversations." back="/profile">{conversations.map((conversation) => <Row key={conversation.id} href={`/chat/${conversation.id}`} title={conversation.title}/>)}</Screen> }
