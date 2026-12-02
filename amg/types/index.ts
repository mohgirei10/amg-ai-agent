export type Agent = {
  id: string
  name: string
  role: string
  bio: string
  prompt: string
  chats: string
  memories: string
  initials: string
}
export type Tool = { id: string; name: string; blurb: string; agent: string }
export type Conversation = { id: string; title: string; agent: string }
export type Message = { role: 'user' | 'assistant'; content: string }
