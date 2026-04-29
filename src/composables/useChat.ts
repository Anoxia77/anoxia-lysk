import { ref } from 'vue'
import { useChatStore } from '@/stores/chatStore'
import { sendMessage } from '@/utils/api'
import type { Character, Message } from '@/types/character'

export function useChat() {
  const chatStore = useChatStore()
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  async function sendUserMessage(character: Character, content: string) {
    if (!content.trim() || isLoading.value) return

    error.value = null

    // Add user message
    chatStore.addMessage(character.id, 'user', content)

    // Set loading state
    isLoading.value = true
    chatStore.isLoading = true

    try {
      // Get response from API
      const response = await sendMessage(character, chatStore.getMessages(character.id))

      // Add character response
      chatStore.addMessage(character.id, 'char', response)
    } catch (e) {
      error.value = '深空信号中断，请稍后重试'
      // Add fallback response
      chatStore.addMessage(character.id, 'char', '……抱歉，信号不稳定。')
    } finally {
      isLoading.value = false
      chatStore.isLoading = false
    }
  }

  function getChatMessages(charId: string): Message[] {
    return chatStore.getMessages(charId)
  }

  function clearChatHistory(charId: string) {
    chatStore.clearHistory(charId)
  }

  return {
    isLoading,
    error,
    sendUserMessage,
    getChatMessages,
    clearChatHistory
  }
}
