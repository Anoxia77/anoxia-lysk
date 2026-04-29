<script setup lang="ts">
import { computed } from 'vue'
import type { Character } from '@/types/character'

const form = defineModel<Character>()

const previewContent = computed(() => {
  return form.value?.systemPrompt || '（暂无内容）'
})

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}
</script>

<template>
  <div class="bg-panel/70 border border-border rounded-xl px-6 py-5 mb-5" v-if="form">
    <div class="flex items-center justify-between mb-3">
      <div class="text-sm font-medium text-text2 tracking-wide flex items-center gap-1.5">
        <span>✍</span> System Prompt（人设核心）
      </div>
    </div>

    <div class="text-xs text-text3 mb-3 leading-relaxed">
      定义角色的性格、说话方式、关系背景与行为规则。支持换行书写。建议包含：<strong class="text-text2 font-medium">角色身份、性格特点、说话风格、回复限制</strong>。
    </div>

    <textarea
      v-model="form.systemPrompt"
      class="w-full bg-bg/80 border border-border rounded-xl px-3.5 py-3 text-text text-sm font-sans leading-relaxed transition-colors duration-200 resize-y min-h-40 tracking-wide placeholder:text-text3 focus:border-accent-2/40"
      style="box-shadow: var(--shadow-focus)"
      placeholder="在此输入角色的系统提示词……"
    />

    <div class="mt-3 text-[10px] text-gold-2 tracking-widest flex items-center gap-1.5">
      <span>✦</span> PREVIEW — 实时预览（最终发送内容）
    </div>

    <div
      class="bg-bg/90 border border-gold/15 rounded-xl px-3.5 py-3.5 mt-3 text-xs text-text2 leading-relaxed max-h-32 overflow-y-auto"
      v-html="escapeHtml(previewContent).replace(/\n/g, '<br>')"
    />
  </div>
</template>
