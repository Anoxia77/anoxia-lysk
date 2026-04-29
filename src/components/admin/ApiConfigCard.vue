<script setup lang="ts">
import type { Character } from '@/types/character'

const form = defineModel<Character>()
</script>

<template>
  <div class="bg-panel/70 border border-border rounded-xl px-6 py-5 mb-5" v-if="form">
    <div class="flex items-center justify-between mb-3">
      <div class="text-sm font-medium text-text2 tracking-wide flex items-center gap-1.5">
        <span>⚙</span> 对话参数
      </div>
    </div>

    <div class="flex gap-3.5">
      <div class="flex-1">
        <label class="block text-xs text-text3 mb-1.5 tracking-wide font-light">最大回复长度（tokens）</label>
        <input
          v-model.number="form.maxTokens"
          type="number"
          min="50"
          max="1000"
          class="w-full bg-bg/80 border border-border rounded-xl px-3.5 py-2.5 text-text text-sm font-sans transition-colors duration-200 tracking-wide placeholder:text-text3 focus:border-accent-2/40"
          style="box-shadow: var(--shadow-focus)"
          placeholder="300"
        >
      </div>
      <div class="flex-1">
        <label class="block text-xs text-text3 mb-1.5 tracking-wide font-light">回复风格</label>
        <select
          v-model="form.temperature"
          class="w-full bg-bg/80 border border-border rounded-xl px-3.5 py-2.5 text-text text-sm font-sans transition-colors duration-200 tracking-wide cursor-pointer focus:border-accent-2/40"
          style="box-shadow: var(--shadow-focus)"
        >
          <option value="precise">简练克制</option>
          <option value="balanced">平衡自然</option>
          <option value="creative">活泼创意</option>
        </select>
      </div>
    </div>
  </div>
</template>
