import Screen from '@/components/Screen'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import { memories } from '@/lib/data'
export default function Memory() { return <Screen title="Memory" sub="Things your agents keep in mind across chats." back="/profile">{memories.map((memory, index) => <Card key={memory} className="flex items-center gap-4 px-5 py-4"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black text-xs text-white">{String(index + 1).padStart(2,'0')}</span><p className="text-sm leading-5">{memory}</p></Card>)}<Badge>PERSONAL CONTEXT</Badge></Screen> }
