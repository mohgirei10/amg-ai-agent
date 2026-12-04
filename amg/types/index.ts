export type Agent = {
  id: string
  aliases?: string[]
  code: string
  name: string
  shortName: string
  role: string
  tagline: string
  bio: string
  prompt: string
  capabilities: string[]
  examplePrompts: string[]
  accentHex: string
  iconName: 'PenTool' | 'Terminal' | 'Radar' | 'Briefcase' | 'GraduationCap'
  chats: string
  memories: string
  latency: string
  clearance: string
  initials: string
}

export type Tool = {
  id: string
  code: string
  name: string
  blurb: string
  agent: string
  shortcut: string
}

export type Conversation = {
  id: string
  title: string
  agent: string
}

export type Message = {
  role: 'user' | 'assistant'
  content: string
  timestamp?: number
}
