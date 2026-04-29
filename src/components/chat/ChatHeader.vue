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
  <div class="px-6 py-3.5 border-b border-border flex items-center gap-3.5 bg-panel/80 backdrop-blur shrink-0">
    <!-- Avatar -->
    <div
      class="w-10 h-10 rounded-full border-2 border-accent-2 flex items-center justify-center font-serif font-semibold text-base shrink-0 shadow-glow-purple"
      :class="avatarClass"
      :style="{ color: getCharColor(character.colorClass) }"
    >
      {{ character.emoji }}
    </div>

    <!-- Info -->
    <div class="flex-1">
      <div class="font-serif text-base font-semibold tracking-wide" :style="{ color: getCharColor(character.colorClass) }">
        {{ character.name }}
      </div>
      <div class="text-xs text-text3 flex items-center gap-1.5 mt-0.5">
        <span class="w-1 h-1 rounded-full bg-success shadow-glow-success" />
        在线 · {{ character.role }}
      </div>
    </div>

    <!-- Tags -->
    <div class="flex gap-1.5 flex-wrap">
      <span
        v-for="tag in character.tags"
        :key="tag"
        class="text-[10px] px-2 py-0.5 rounded-full border font-light"
        :style="{
          borderColor: `${getCharColor(character.colorClass)}30`,
          color: getCharColor(character.colorClass),
          background: `${getCharColor(character.colorClass)}15`
        }"
      >
        {{ tag }}
      </span>
    </div>

    <!-- Skill badge -->
    <div
      v-if="character.skillEnabled && character.skillName"
      class="text-xs px-3 py-1 rounded-full bg-gold/10 border border-gold/30 text-gold flex items-center gap-1 whitespace-nowrap"
    >
      <span class="text-[10px]">✦</span>
      {{ character.skillName }}
    </div>
  </div>
</template>
