<script setup lang="ts">
import type { Character, Message } from '@/types/character'
import MessageBubble from './MessageBubble.vue'

defineProps<{
  messages: Message[]
  character: Character
}>()
</script>

<template>
  <div class="flex flex-col gap-4">
    <MessageBubble
      v-for="msg in messages"
      :key="msg.id"
      :message="msg"
      :character="character"
    />
  </div>
</template>
