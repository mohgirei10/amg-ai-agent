'use client'
import { useCallback, useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import Link from 'next/link'
import { ArrowUp, ChevronLeft, Copy, RefreshCw, Sparkles, Square, Check, MessageSquareText } from 'lucide-react'
import type { Message } from '@/types'
import { agents } from '@/lib/data'
import { getConversation, saveConversation } from '@/lib/chat-storage'

const starters = [
  'Help me think through a difficult problem',
  'Turn this idea into a practical plan',
  'Review some code and find improvements',
  'Write something clear and compelling',
]

export default function Chat({ agentId, title = 'New chat', conversationId }: { agentId?: string; title?: string; conversationId?: string }) {
  const [activeAgentId, setActiveAgentId] = useState(agentId)
  const agent = agents.find((item) => item.id === activeAgentId)
  const [conversationTitle, setConversationTitle] = useState(title)
  const [id, setId] = useState(conversationId ?? '')
  const [messages, setMessages] = useState<Message[]>([])
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState<number | null>(null)
  const abortRef = useRef<AbortController | null>(null)
  const bottomRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef(title)

  useEffect(() => {
    const nextId = conversationId || (typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `chat-${Date.now()}`)
    setId(nextId)
    if (conversationId) {
      const saved = getConversation(conversationId)
      if (saved) {
        setMessages(saved.messages)
        setActiveAgentId(saved.agentId)
        setConversationTitle(saved.title)
        titleRef.current = saved.title
      }
    }
  }, [conversationId])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, busy])

  useEffect(() => {
    if (!id || messages.length === 0) return
    const firstUser = messages.find((message) => message.role === 'user')
    const generatedTitle = firstUser?.content.slice(0, 58) || title
    saveConversation({ id, title: titleRef.current === 'New chat' || titleRef.current === 'Chat' ? generatedTitle : titleRef.current, agentId: activeAgentId, messages, updatedAt: Date.now() })
  }, [id, messages, activeAgentId, title])

  const requestReply = useCallback(async (history: Message[]) => {
    if (busy) return
    setBusy(true)
    setError('')
    const controller = new AbortController()
    abortRef.current = controller
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ messages: history, agentId: activeAgentId }),
        signal: controller.signal,
      })
      const data: { reply?: string } = await response.json()
      if (!response.ok) throw new Error(data.reply || 'The assistant could not complete this request.')
      setMessages([...history, { role: 'assistant', content: data.reply ?? 'I could not create a response. Please try again.' }])
    } catch (cause) {
      if (cause instanceof Error && cause.name === 'AbortError') return
      setMessages(history)
      setError(cause instanceof Error ? cause.message : 'Could not reach the server. Check your connection and try again.')
    } finally {
      setBusy(false)
      abortRef.current = null
    }
  }, [activeAgentId, busy])

  async function send(event?: FormEvent<HTMLFormElement>, prompt?: string) {
    event?.preventDefault()
    const content = (prompt ?? text).trim()
    if (!content || busy) return
    const next = [...messages, { role: 'user' as const, content }]
    setMessages(next)
    setText('')
    await requestReply(next)
  }

  function retry() {
    const history = messages[messages.length - 1]?.role === 'assistant' ? messages.slice(0, -1) : messages
    if (history.length && history[history.length - 1].role === 'user') void requestReply(history)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      void send()
    }
  }

  async function copyMessage(content: string, index: number) {
    try {
      await navigator.clipboard.writeText(content)
      setCopied(index)
      window.setTimeout(() => setCopied(null), 1600)
    } catch { setError('Clipboard access is unavailable in this browser.') }
  }

  const displayTitle = agent?.name ?? conversationTitle
  return <main className="mx-auto flex min-h-screen w-full max-w-[760px] flex-col px-4 pb-5 pt-5 sm:px-7">
    <header className="mb-5 flex items-center gap-3 border-b border-white/10 pb-4">
      <Link href="/home" aria-label="Back to home" className="glass flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-silver"><ChevronLeft size={19}/></Link>
      <div className="min-w-0"><p className="truncate text-sm font-semibold">{displayTitle}</p><p className="mt-0.5 text-[10px] text-muted">{agent ? agent.role : 'AMG AI workspace'} · Private session</p></div>
      <Link href="/history" className="ml-auto flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-2 text-[11px] text-silver hover:bg-white/5"><MessageSquareText size={14}/> History</Link>
    </header>

    <section className="chat-scroll flex-1 space-y-5 overflow-y-auto pb-8" aria-live="polite">
      {messages.length === 0 && <div className="mx-auto mt-10 max-w-xl">
        <div className="accent-glow mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-white"><Sparkles size={24}/></div>
        <h1 className="mt-5 text-center text-2xl font-semibold tracking-tight sm:text-3xl">{agent ? `Let’s work with ${agent.name.replace(' Agent','')}.` : 'What can we make happen?'}</h1>
        <p className="mx-auto mt-2 max-w-md text-center text-sm leading-6 text-muted">{agent?.bio ?? 'Bring a question, an idea or a challenge. Your AMG assistant is ready to help you move forward.'}</p>
        <div className="mt-8 grid gap-2 sm:grid-cols-2">{starters.map((starter) => <button key={starter} type="button" onClick={() => void send(undefined, starter)} className="glass rounded-2xl p-4 text-left text-xs leading-5 text-silver transition hover:border-red-500/40 hover:bg-white/[.07]"><span className="mb-2 block text-accent"><Sparkles size={14}/></span>{starter}</button>)}</div>
      </div>}
      {messages.map((message, index) => <article key={`${index}-${message.role}`} className={`group flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
        <div className={`max-w-[92%] rounded-3xl px-4 py-3.5 sm:max-w-[85%] ${message.role === 'user' ? 'rounded-br-lg bg-accent text-white shadow-[0_10px_28px_rgba(212,0,0,.16)]' : 'glass rounded-bl-lg text-ink'}`}>
          <p className="whitespace-pre-wrap break-words text-sm leading-7">{message.content}</p>
          {message.role === 'assistant' && <div className="mt-3 flex items-center gap-3 border-t border-white/10 pt-2 opacity-80"><button type="button" onClick={() => void copyMessage(message.content, index)} className="inline-flex items-center gap-1 text-[10px] text-muted hover:text-white" aria-label="Copy response">{copied === index ? <Check size={12}/> : <Copy size={12}/>} {copied === index ? 'Copied' : 'Copy'}</button>{index === messages.length - 1 && !busy && <button type="button" onClick={retry} className="inline-flex items-center gap-1 text-[10px] text-muted hover:text-white"><RefreshCw size={12}/> Regenerate</button>}</div>}
        </div>
      </article>)}
      {busy && <div className="glass flex w-fit items-center gap-2 rounded-full px-4 py-3 text-xs text-silver"><span className="h-2 w-2 animate-pulse rounded-full bg-accent"/> AMG is thinking… <button type="button" onClick={() => abortRef.current?.abort()} className="ml-2 inline-flex items-center gap-1 text-muted hover:text-white"><Square size={11}/> Stop</button></div>}
      {error && <div role="alert" className="rounded-2xl border border-red-500/30 bg-red-500/10 p-3 text-xs leading-5 text-red-200">{error}<button type="button" onClick={retry} className="ml-2 font-semibold underline underline-offset-2">Try again</button></div>}
      <div ref={bottomRef}/>
    </section>

    <form onSubmit={(event) => void send(event)} className="glass sticky bottom-3 rounded-[26px] p-2 shadow-lift">
      <div className="flex items-end gap-2"><textarea value={text} onChange={(event) => setText(event.target.value)} onKeyDown={handleKeyDown} aria-label="Message your agent" placeholder="Message AMG…" rows={1} className="max-h-36 min-h-12 min-w-0 flex-1 resize-y bg-transparent px-4 py-3 text-sm leading-6 text-white outline-none placeholder:text-neutral-500"/><button disabled={busy || !text.trim()} aria-label="Send message" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-white shadow-[0_8px_20px_rgba(212,0,0,.25)] transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-35"><ArrowUp size={20}/></button></div>
      <div className="flex items-center justify-between px-4 pb-1 pt-1"><span className="text-[9px] text-muted">Enter to send · Shift + Enter for a new line</span><span className="text-[9px] text-muted">AMG AI</span></div>
    </form>
    <p className="pt-3 text-center text-[9px] text-muted">AI can make mistakes. Check important information.</p>
  </main>
}
