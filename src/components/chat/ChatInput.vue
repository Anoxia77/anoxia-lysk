<script setup lang="ts">
import { ref } from 'vue'
import type { Character } from '@/types/character'

const props = defineProps<{
  character: Character
  disabled: boolean
  error: string | null
}>()

const emit = defineEmits<{
  send: [content: string]
}>()

const inputText = ref('')
const textareaRef = ref<HTMLTextAreaElement | null>(null)

function handleInput() {
  autoResize()
}

function autoResize() {
  if (textareaRef.value) {
    textareaRef.value.style.height = 'auto'
    textareaRef.value.style.height = Math.min(textareaRef.value.scrollHeight, 110) + 'px'
  }
}

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault()
    sendMessage()
  }
}

function sendMessage() {
  if (!inputText.value.trim() || props.disabled) return
  emit('send', inputText.value.trim())
  inputText.value = ''
  autoResize()
}

function useSuggestion(suggestion: string) {
  inputText.value = suggestion
  autoResize()
  textareaRef.value?.focus()
}
</script>

<template>
  <div class="px-6 py-3 border-t border-border bg-panel/90 backdrop-blur shrink-0">
    <!-- Suggestions -->
    <div v-if="character.suggestions?.length" class="flex gap-1.5 mb-2 flex-wrap">
      <button
        v-for="sug in character.suggestions"
        :key="sug"
        class="text-xs px-3 py-1 rounded-full border border-border bg-transparent text-text2 cursor-pointer transition-all duration-200 font-sans whitespace-nowrap hover:bg-accent-2/10 hover:border-accent-2 hover:text-accent-3"
        @click="useSuggestion(sug)"
      >
        {{ sug }}
      </button>
    </div>

    <!-- Input row -->
    <div class="flex gap-2 items-end">
      <textarea
        ref="textareaRef"
        v-model="inputText"
        class="flex-1 bg-panel-2/80 border border-border rounded-xl px-3.5 py-3 text-text text-sm font-sans resize-none max-h-28 min-h-11 transition-colors duration-200 leading-relaxed placeholder:text-text3 focus:border-accent-2/40"
        style="box-shadow: var(--shadow-focus)"
        :placeholder="`对${character.name}说点什么……`"
        rows="1"
        :disabled="disabled"
        @input="handleInput"
        @keydown="handleKeydown"
      />

      <button
        class="w-11 h-11 rounded-xl bg-gradient-to-br from-accent-2 to-purple-600 border-none cursor-pointer flex items-center justify-center transition-all duration-200 shrink-0 shadow-btn hover:-translate-y-0.5 hover:shadow-btn-hover active:scale-95 disabled:opacity-45 disabled:cursor-not-allowed disabled:translate-y-0"
        :disabled="disabled || !inputText.trim()"
        @click="sendMessage"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
          <path d="M2 21l21-9L2 3v7l15 2-15 2z" />
        </svg>
      </button>
    </div>

    <!-- Error notice -->
    <div
      v-if="error"
      class="text-xs text-danger text-center py-1 mt-1"
    >
      {{ error }}
    </div>
  </div>
</template>
