<script setup lang="ts">
import type { Character } from '@/types/character'

const form = defineModel<Character>()
</script>

<template>
  <div class="bg-panel/70 border border-border rounded-xl px-6 py-5 mb-5" v-if="form">
    <div class="flex items-center justify-between mb-3">
      <div class="text-sm font-medium text-text2 tracking-wide flex items-center gap-1.5">
        <span>◈</span> 基础信息
      </div>
    </div>

    <div class="flex gap-3.5">
      <div class="flex-1">
        <label class="block text-xs text-text3 mb-1.5 tracking-wide font-light">角色名称</label>
        <input
          v-model="form.name"
          class="w-full bg-bg/80 border border-border rounded-xl px-3.5 py-2.5 text-text text-sm font-sans transition-colors duration-200 tracking-wide placeholder:text-text3 focus:border-accent-2/40"
          style="box-shadow: var(--shadow-focus)"
          placeholder="角色名称"
        >
      </div>
      <div class="flex-1">
        <label class="block text-xs text-text3 mb-1.5 tracking-wide font-light">职业 / 身份</label>
        <input
          v-model="form.role"
          class="w-full bg-bg/80 border border-border rounded-xl px-3.5 py-2.5 text-text text-sm font-sans transition-colors duration-200 tracking-wide placeholder:text-text3 focus:border-accent-2/40"
          style="box-shadow: var(--shadow-focus)"
          placeholder="如：深空猎人 / S级战略官"
        >
      </div>
    </div>

    <div class="mt-3">
      <label class="block text-xs text-text3 mb-1.5 tracking-wide font-light">标签（用逗号分隔）</label>
      <input
        :value="form.tags?.join('，')"
        @input="form.tags = ($event.target as HTMLInputElement).value.split(/[，,]/).map(t => t.trim()).filter(Boolean)"
        class="w-full bg-bg/80 border border-border rounded-xl px-3.5 py-2.5 text-text text-sm font-sans transition-colors duration-200 tracking-wide placeholder:text-text3 focus:border-accent-2/40"
        style="box-shadow: var(--shadow-focus)"
        placeholder="如：冷峻，深情，理性"
      >
    </div>

    <div class="mt-3">
      <label class="block text-xs text-text3 mb-1.5 tracking-wide font-light">开场白</label>
      <input
        v-model="form.greeting"
        class="w-full bg-bg/80 border border-border rounded-xl px-3.5 py-2.5 text-text text-sm font-sans transition-colors duration-200 tracking-wide placeholder:text-text3 focus:border-accent-2/40"
        style="box-shadow: var(--shadow-focus)"
        placeholder="进入聊天时角色说的第一句话"
      >
    </div>
  </div>
</template>
