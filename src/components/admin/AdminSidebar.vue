<script setup lang="ts">
import type { Character } from '@/types/character'
import { getCharColor } from '@/utils/constants'

const props = defineProps<{
  characters: Character[]
  selectedId?: string
}>()

const emit = defineEmits<{
  select: [char: Character]
}>()
</script>

<template>
  <aside class="w-64 shrink-0 bg-panel border-r border-border flex flex-col overflow-hidden">
    <div class="py-5 px-4 border-b border-border2">
      <div class="text-xs text-text3 tracking-widest font-light mb-1">
        CHARACTER SETTINGS
      </div>
      <div class="font-serif text-base text-gold tracking-wide">
        角色 Skills 配置
      </div>
    </div>

    <div class="flex-1 overflow-y-auto px-2.5 py-2">
      <div
        v-for="char in characters"
        :key="char.id"
        class="flex items-center gap-2.5 px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-200 border border-transparent mb-1 hover:bg-accent-2/5 hover:border-border2"
        :class="{ 'bg-accent-2/10 border-accent-2/30': selectedId === char.id }"
        @click="emit('select', char)"
      >
        <!-- Avatar -->
        <div
          class="w-9 h-9 rounded-full border-2 border-border shrink-0 flex items-center justify-center font-serif font-semibold text-sm"
          :class="`avatar-${char.colorClass}`"
          :style="{ color: getCharColor(char.colorClass) }"
        >
          {{ char.emoji }}
        </div>

        <!-- Name -->
        <div
          class="text-sm font-medium flex-1"
          :class="selectedId === char.id ? 'text-accent-3' : ''"
        >
          {{ char.name }}
        </div>

        <!-- Status badge -->
        <div
          class="text-[10px] px-1.5 py-0.5 rounded"
          :class="char.skillEnabled && char.skillName ? 'bg-gold/10 border border-gold/25 text-gold-2' : 'bg-text3/15 border border-text3/20 text-text3'"
        >
          {{ char.skillEnabled && char.skillName ? 'Skills已设' : '默认' }}
        </div>
      </div>
    </div>
  </aside>
</template>
