export interface Conversation {
  id: string
  agent_id: string
  title: string
  created_at: string
}

export interface Message {
  id: string
  conversation_id: string
  role: 'user' | 'assistant'
  content: string
  created_at: string
}

export interface AgentMemory {
  id: string
  agent_id: string
  memory_key: string
  memory_value: string
  updated_at: string
}
