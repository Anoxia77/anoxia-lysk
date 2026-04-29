import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Message, ChatHistory } from '@/types/character'

const STORAGE_KEY = 'lysk_chat_history'

export const useChatStore = defineStore('chat', () => {
  const history = ref<ChatHistory>({})
  const isLoading = ref(false)
  const currentCharId = ref<string | null>(null)

  // Initialize from localStorage
  function init() {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        history.value = JSON.parse(stored)
      } catch {
        history.value = {}
      }
    }
  }

  // Save to localStorage
  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history.value))
  }

  // Get messages for a character
  function getMessages(charId: string): Message[] {
    return history.value[charId] || []
  }

  // Add message
  function addMessage(charId: string, role: 'user' | 'char', content: string) {
    if (!history.value[charId]) {
      history.value[charId] = []
    }
    const message: Message = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      role,
      content,
      timestamp: Date.now()
    }
    history.value[charId].push(message)
    save()
    return message
  }

  // Clear history for a character
  function clearHistory(charId: string) {
    history.value[charId] = []
    save()
  }

  // Clear all history
  function clearAll() {
    history.value = {}
    save()
  }

  return {
    history,
    isLoading,
    currentCharId,
    init,
    getMessages,
    addMessage,
    clearHistory,
    clearAll
  }
})
