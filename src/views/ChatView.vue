<script setup lang="ts">
import { ref, computed, onMounted, nextTick, watch } from 'vue'
import { useCharacterStore } from '@/stores/characterStore'
import { useChatStore } from '@/stores/chatStore'
import { useChat } from '@/composables/useChat'
import type { Character } from '@/types/character'
import ChatSidebar from '@/components/chat/ChatSidebar.vue'
import ChatHeader from '@/components/chat/ChatHeader.vue'
import MessageList from '@/components/chat/MessageList.vue'
import ChatInput from '@/components/chat/ChatInput.vue'
import WelcomeScreen from '@/components/chat/WelcomeScreen.vue'
import TypingIndicator from '@/components/chat/TypingIndicator.vue'

const characterStore = useCharacterStore()
const chatStore = useChatStore()
const { isLoading, error, sendUserMessage, getChatMessages } = useChat()

const selectedChar = ref<Character | null>(null)
const messagesContainer = ref<HTMLElement | null>(null)

onMounted(() => {
  characterStore.init()
  chatStore.init()
})

const messages = computed(() => {
  if (!selectedChar.value) return []
  return getChatMessages(selectedChar.value.id)
})

function selectCharacter(char: Character) {
  selectedChar.value = char
  chatStore.currentCharId = char.id

  // Send greeting if no messages
  nextTick(() => {
    if (getChatMessages(char.id).length === 0) {
      setTimeout(() => {
        chatStore.addMessage(char.id, 'char', char.greeting || '你好。')
      }, 350)
    }
  })
}

async function handleSend(content: string) {
  if (!selectedChar.value) return
  await sendUserMessage(selectedChar.value, content)
}

function scrollToBottom() {
  nextTick(() => {
    if (messagesContainer.value) {
      messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
    }
  })
}

// Only watch message count changes, not deep watch
watch(() => messages.value.length, scrollToBottom)
</script>

<template>
  <div class="flex h-full">
    <!-- Sidebar -->
    <ChatSidebar
      :characters="characterStore.characters"
      :selected-id="selectedChar?.id"
      @select="selectCharacter"
    />

    <!-- Main Chat Area -->
    <div class="flex-1 flex flex-col overflow-hidden bg-gradient-to-b from-bg/40 to-bg/70">
      <template v-if="selectedChar">
        <ChatHeader :character="selectedChar" />

        <div ref="messagesContainer" class="flex-1 overflow-y-auto p-5 flex flex-col gap-4">
          <MessageList
            :messages="messages"
            :character="selectedChar"
          />
          <TypingIndicator v-if="isLoading" :character="selectedChar" />
        </div>

        <ChatInput
          :character="selectedChar"
          :disabled="isLoading"
          :error="error"
          @send="handleSend"
        />
      </template>

      <WelcomeScreen v-else />
    </div>
  </div>
</template>
