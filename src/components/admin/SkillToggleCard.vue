<script setup lang="ts">
import type { Character } from '@/types/character'

const form = defineModel<Character>()
</script>

<template>
  <div class="bg-panel/70 border border-border rounded-xl px-6 py-5 mb-5" v-if="form">
    <div class="flex items-center justify-between mb-3">
      <div class="text-sm font-medium text-text2 tracking-wide flex items-center gap-1.5">
        <span>⚡</span> Skills 开关
      </div>
      <label class="relative w-9 h-5 cursor-pointer">
        <input
          v-model="form.skillEnabled"
          type="checkbox"
          class="sr-only peer"
        >
        <div class="absolute inset-0 bg-text3/30 rounded-full transition-colors duration-300 border border-border peer-checked:bg-accent-2/40 peer-checked:border-accent-2/50" />
        <div class="absolute w-3.5 h-3.5 rounded-full bg-text3 left-0.5 top-0.5 transition-transform duration-300 peer-checked:translate-x-4 peer-checked:bg-accent" />
      </label>
    </div>

    <div class="text-xs text-text3 mb-3 leading-relaxed">
      关闭后将使用默认提示，角色仅以名字为线索进行通用对话。
    </div>

    <div>
      <label class="block text-xs text-text3 mb-1.5 tracking-wide font-light">Skills 名称（展示用）</label>
      <input
        v-model="form.skillName"
        class="w-full bg-bg/80 border border-border rounded-xl px-3.5 py-2.5 text-text text-sm font-sans transition-colors duration-200 tracking-wide placeholder:text-text3 focus:border-accent-2/40"
        style="box-shadow: var(--shadow-focus)"
        placeholder="如：冷静战略官、温柔腹黑咨询师"
      >
    </div>
  </div>
</template>
