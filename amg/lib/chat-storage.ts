import type { Message } from '@/types'

export type SavedConversation = {
  id: string
  title: string
  agentId?: string
  messages: Message[]
  updatedAt: number
}

const STORAGE_KEY = 'amg:conversations:v1'

export function readConversations(): SavedConversation[] {
  if (typeof window === 'undefined') return []
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '[]')
    return Array.isArray(parsed) ? parsed.filter((item) => item && typeof item.id === 'string' && Array.isArray(item.messages)) : []
  } catch {
    return []
  }
}

export function saveConversation(conversation: SavedConversation) {
  if (typeof window === 'undefined') return
  const current = readConversations().filter((item) => item.id !== conversation.id)
  current.unshift(conversation)
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(current.slice(0, 100)))
}

export function getConversation(id: string) {
  return readConversations().find((item) => item.id === id)
}
