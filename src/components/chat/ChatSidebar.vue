<script setup lang="ts">
import type { Character } from '@/types/character'
import CharacterCard from './CharacterCard.vue'

defineProps<{
  characters: Character[]
  selectedId?: string
}>()

const emit = defineEmits<{
  select: [char: Character]
}>()
</script>

<template>
  <aside class="w-72 shrink-0 bg-gradient-to-b from-panel to-bg border-r border-border flex flex-col overflow-hidden">
    <div class="py-5 px-4 border-b border-border2 text-center">
      <div class="font-serif text-sm font-light text-text3 tracking-widest">
        SELECT YOUR PARTNER
      </div>
    </div>

    <div class="flex items-center gap-2 px-4 py-3">
      <div class="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <span class="text-[10px] text-text3 tracking-wider whitespace-nowrap">选择你的他</span>
      <div class="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
    </div>

    <div class="flex-1 overflow-y-auto px-2.5 pb-2">
      <CharacterCard
        v-for="char in characters"
        :key="char.id"
        :character="char"
        :is-selected="selectedId === char.id"
        @click="emit('select', char)"
      />
    </div>
  </aside>
</template>
