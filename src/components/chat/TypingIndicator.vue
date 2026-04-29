<script setup lang="ts">
import { computed } from 'vue'
import type { Character } from '@/types/character'
import { getCharColor } from '@/utils/constants'

const props = defineProps<{
  character: Character
}>()

const avatarClass = computed(() => `avatar-${props.character.colorClass}`)
</script>

<template>
  <div class="flex gap-2.5 max-w-2xl self-start animate-msg-in">
    <!-- Avatar -->
    <div
      class="w-8 h-8 rounded-full shrink-0 bg-panel border border-border flex items-center justify-center text-xs font-serif font-semibold mt-0.5"
      :class="avatarClass"
      :style="{ color: getCharColor(character.colorClass) }"
    >
      {{ character.emoji }}
    </div>

    <!-- Typing bubbles -->
    <div class="max-w-md">
      <div class="text-xs text-text3 mb-1 px-1">
        {{ character.name }}
      </div>
      <div
        class="px-4 py-3 rounded-xl text-sm flex items-center gap-1 char-bubble border rounded-tl-sm"
        :style="{ borderColor: `${getCharColor(character.colorClass)}20` }"
      >
        <div class="w-1.5 h-1.5 rounded-full bg-accent-2 animate-typing-bounce" />
        <div class="w-1.5 h-1.5 rounded-full bg-accent-2 animate-typing-bounce [animation-delay:0.2s]" />
        <div class="w-1.5 h-1.5 rounded-full bg-accent-2 animate-typing-bounce [animation-delay:0.4s]" />
      </div>
    </div>
  </div>
</template>
