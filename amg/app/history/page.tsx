'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, MessageSquare, Trash2 } from 'lucide-react'
import Screen from '@/components/Screen'
import Row from '@/components/Row'
import { readConversations, type SavedConversation } from '@/lib/chat-storage'
export default function History() {
  const [items, setItems] = useState<SavedConversation[]>([])
  useEffect(() => { setItems(readConversations()) }, [])
  function clearHistory() {
    if (!window.confirm('Delete all saved conversations from this browser?')) return
    window.localStorage.removeItem('amg:conversations:v1')
    setItems([])
  }
  return <Screen title="Chat history" sub="Your conversations, saved on this device." back="/profile">
    {items.length === 0 ? <div className="glass rounded-card px-6 py-10 text-center"><MessageSquare className="mx-auto text-accent" size={25}/><h2 className="mt-4 text-base font-semibold">A fresh start.</h2><p className="mt-2 text-xs leading-5 text-muted">Your conversations will appear here after you start chatting.</p><Link href="/chat" className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-xs font-semibold text-white">Start a chat <ArrowUpRight size={14}/></Link></div> : <>
      <div className="mb-3 flex items-center justify-between"><p className="text-xs text-muted">{items.length} saved conversation{items.length === 1 ? '' : 's'}</p><button onClick={clearHistory} className="inline-flex items-center gap-1 text-[10px] text-muted hover:text-red-300"><Trash2 size={12}/> Clear history</button></div>
      {items.map((item) => <Row key={item.id} href={`/chat/${item.id}`} title={item.title} sub={`${item.messages.length} messages · ${new Date(item.updatedAt).toLocaleDateString()}`}/>) }
    </>}
  </Screen>
}
