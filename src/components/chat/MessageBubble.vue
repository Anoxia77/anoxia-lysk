<script setup lang="ts">
import { computed } from 'vue'
import type { Character, Message } from '@/types/character'
import { getCharColor } from '@/utils/constants'

const props = defineProps<{
  message: Message
  character: Character
}>()

const avatarClass = computed(() => `avatar-${props.character.colorClass}`)

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}
</script>

<template>
  <div
    class="flex gap-2.5 max-w-2xl animate-msg-in"
    :class="message.role === 'user' ? 'flex-row-reverse self-end' : 'self-start'"
  >
    <!-- Avatar -->
    <div
      v-if="message.role === 'char'"
      class="w-8 h-8 rounded-full shrink-0 bg-panel border border-border flex items-center justify-center text-xs font-serif font-semibold mt-0.5"
      :class="avatarClass"
      :style="{ color: getCharColor(character.colorClass) }"
    >
      {{ character.emoji }}
    </div>
    <div
      v-else
      class="w-8 h-8 rounded-full shrink-0 bg-accent-2/20 flex items-center justify-center text-xs font-serif font-semibold mt-0.5 text-accent"
    >
      你
    </div>

    <!-- Content -->
    <div class="max-w-md">
      <div
        class="text-xs text-text3 mb-1 px-1"
        :class="message.role === 'user' ? 'text-right' : ''"
      >
        {{ message.role === 'user' ? '你' : character.name }}
      </div>
      <div
        class="px-3.5 py-2.5 rounded-xl text-sm leading-relaxed"
        :class="message.role === 'user' ? 'bg-accent-2/15 border border-accent-2/20 rounded-tr-sm' : 'char-bubble border rounded-tl-sm'"
        :style="message.role === 'char' ? { borderColor: `${getCharColor(character.colorClass)}20` } : {}"
        v-html="escapeHtml(message.content).replace(/\n/g, '<br>')"
      />
    </div>
  </div>
</template>
