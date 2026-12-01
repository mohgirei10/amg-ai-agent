'use client'
import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { ArrowUp, ChevronLeft, Sparkles } from 'lucide-react'
import type { Message } from '@/types'
import Card from '@/components/ui/Card'
export default function Chat({ agentId, title = 'New chat' }: { agentId?: string; title?: string }) {
  const [messages, setMessages] = useState<Message[]>([])
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!text.trim() || busy) return
    const next: Message[] = [...messages, { role: 'user', content: text.trim() }]
    setMessages(next); setText(''); setBusy(true)
    try {
      const response = await fetch('/api/chat', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ messages: next, agentId }) })
      const data: { reply?: string } = await response.json()
      setMessages([...next, { role: 'assistant', content: data.reply ?? 'I could not create a response. Please try again.' }])
    } catch {
      setMessages([...next, { role: 'assistant', content: 'Could not reach the server. Check your connection and try again.' }])
    } finally { setBusy(false) }
  }
  return <main className="mx-auto flex min-h-screen w-full max-w-[480px] flex-col px-4 py-5 sm:px-6">
    <header className="mb-5 flex items-center gap-3"><Link href="/home" aria-label="Back to home" className="glass flex h-10 w-10 items-center justify-center rounded-full"><ChevronLeft size={19}/></Link><div><p className="text-sm font-semibold">{title}</p><p className="text-[10px] text-muted">AMG assistant</p></div><span className="ml-auto rounded-full bg-black/5 p-2"><Sparkles size={16}/></span></header>
    <div className="flex-1 space-y-3 overflow-y-auto pb-5">{messages.length === 0 && <Card className="mt-12 px-6 py-8 text-center"><div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-black text-white"><Sparkles size={20}/></div><h1 className="text-xl font-semibold">A clear mind starts here.</h1><p className="mt-2 text-sm text-muted">Ask a question, share an idea or bring a problem to solve.</p></Card>}
      {messages.map((message, index) => <div key={`${message.role}-${index}`} className={`max-w-[88%] whitespace-pre-wrap rounded-3xl px-4 py-3 text-sm leading-6 ${message.role === 'user' ? 'ml-auto rounded-br-lg bg-black text-white' : 'glass rounded-bl-lg'}`}>{message.content}</div>)}
      {busy && <p className="px-3 text-xs text-muted">Thinking…</p>}
    </div>
    <form onSubmit={send} className="glass flex items-center gap-2 rounded-full p-2"><input value={text} onChange={(event) => setText(event.target.value)} aria-label="Message" placeholder="Message your agent…" className="min-w-0 flex-1 bg-transparent px-4 text-sm outline-none placeholder:text-neutral-400"/><button disabled={busy || !text.trim()} aria-label="Send message" className="flex h-11 w-11 items-center justify-center rounded-full bg-black text-white disabled:opacity-35"><ArrowUp size={20}/></button></form>
  </main>
}
