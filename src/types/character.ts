export interface Character {
  id: string
  name: string
  emoji: string
  colorClass: string
  role: string
  tags: string[]
  greeting: string
  skillEnabled: boolean
  skillName: string
  systemPrompt: string
  suggestions: string[]
  maxTokens: number
  temperature: 'precise' | 'balanced' | 'creative'
}

export interface Message {
  id: string
  role: 'user' | 'char'
  content: string
  timestamp: number
}

export interface ChatHistory {
  [characterId: string]: Message[]
}

export type CharacterColorClass = 'shen' | 'li' | 'qi' | 'qin' | 'xia'
