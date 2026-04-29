<script setup lang="ts">
import { computed } from 'vue'
import type { Character } from '@/types/character'
import { getCharColor } from '@/utils/constants'

const props = defineProps<{
  character: Character
  isSelected: boolean
}>()

const avatarClass = computed(() => `avatar-${props.character.colorClass}`)
</script>

<template>
  <div
    class="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-200 border border-transparent mb-1 hover:bg-accent-2/5 hover:border-border2"
    :class="{ 'bg-accent-2/15 border-accent-3/30': isSelected }"
  >
    <!-- Avatar -->
    <div
      class="w-10 h-10 rounded-full border-2 border-border shrink-0 flex items-center justify-center font-serif font-semibold text-base transition-colors duration-200"
      :class="[avatarClass, { 'border-accent-2 shadow-glow-accent': isSelected }]"
      :style="{ color: getCharColor(character.colorClass) }"
    >
      {{ character.emoji }}
    </div>

    <!-- Info -->
    <div class="flex-1 min-w-0">
      <div
        class="text-sm font-medium mb-0.5 transition-colors"
        :class="isSelected ? 'text-accent-3' : 'text-text'"
      >
        {{ character.name }}
      </div>
      <div class="text-xs text-text3 whitespace-nowrap overflow-hidden text-ellipsis">
        {{ character.role }}
      </div>
    </div>

    <!-- Skill indicator -->
    <div
      v-if="character.skillEnabled && character.skillName"
      class="text-[10px] px-1.5 py-0.5 rounded bg-gold/10 border border-gold/25 text-gold-2 whitespace-nowrap ml-0.5"
    >
      ✦
    </div>

    <!-- Online dot -->
    <div class="w-1.5 h-1.5 rounded-full bg-success shadow-glow-success shrink-0" />
  </div>
</template>
