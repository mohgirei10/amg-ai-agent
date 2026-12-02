import type { Agent, Conversation, Tool } from '@/types'

export const agents: Agent[] = [
  { id: 'research', name: 'Research Agent', role: 'Curious by design', bio: 'Find the signal in the noise. Thoughtful research, clear summaries and useful next steps.', prompt: 'You are a careful research assistant. Give sourced, concise answers and say when you are unsure.', chats: '1.2K', memories: '86', initials: 'RA' },
  { id: 'coding', name: 'Coding Agent', role: 'Build with confidence', bio: 'A practical engineering partner for debugging, architecture and shipping better software.', prompt: 'You are an expert software engineer. Give working code with short explanations.', chats: '984', memories: '64', initials: 'CA' },
  { id: 'writing', name: 'Writing Agent', role: 'Words with intention', bio: 'Make every sentence clearer, sharper and more human. From first draft to final polish.', prompt: 'You are a sharp editor. Write clearly, in plain language, and match the requested tone.', chats: '756', memories: '42', initials: 'WA' },
  { id: 'business', name: 'Business Agent', role: 'Ideas into momentum', bio: 'Turn early ideas into practical plans, thoughtful offers and meaningful growth.', prompt: 'You are a practical business advisor for small tech businesses in Nigeria. Be specific and actionable.', chats: '432', memories: '38', initials: 'BA' },
]
export const tools: Tool[] = [
  { id: 'research', name: 'Research', blurb: 'Ask a question and get a sourced summary.', agent: 'research' },
  { id: 'coding', name: 'Coding', blurb: 'Generate, explain or debug code.', agent: 'coding' },
  { id: 'writing', name: 'Writing', blurb: 'Draft emails, posts and proposals.', agent: 'writing' },
]
export const conversations: Conversation[] = [
  { id: 'c1', title: 'Landing page copy for a client', agent: 'writing' },
  { id: 'c2', title: 'Fix a Tailwind layout bug', agent: 'coding' },
  { id: 'c3', title: 'Compare payment gateways', agent: 'research' },
]
export const memories = ['Prefers Next.js, TypeScript and Tailwind', 'Builds client websites under the amg-tech brand', 'Likes short answers with working code']
