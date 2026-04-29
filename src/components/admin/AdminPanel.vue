<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import type { Character } from '@/types/character'
import { getCharColor } from '@/utils/constants'
import BasicInfoCard from './BasicInfoCard.vue'
import SkillToggleCard from './SkillToggleCard.vue'
import SystemPromptCard from './SystemPromptCard.vue'
import SuggestionsCard from './SuggestionsCard.vue'
import ApiConfigCard from './ApiConfigCard.vue'

const props = defineProps<{
  character: Character
  showToast: boolean
  toastMessage: string
}>()

const emit = defineEmits<{
  save: [id: string, updates: Partial<Character>]
  reset: [id: string]
  clearHistory: [id: string]
  goToChat: [char: Character]
}>()

// Local form state
const form = ref<Character>(JSON.parse(JSON.stringify(props.character)))

// Watch for character changes
watch(() => props.character, (newChar) => {
  form.value = JSON.parse(JSON.stringify(newChar))
}, { deep: true })

function handleSave() {
  emit('save', props.character.id, { ...form.value })
}

function handleReset() {
  emit('reset', props.character.id)
}

function handleClearHistory() {
  emit('clearHistory', props.character.id)
}

function goToChat() {
  emit('goToChat', form.value)
}

const avatarClass = computed(() => `avatar-${props.character.colorClass}`)
</script>

<template>
  <div class="flex-1 overflow-y-auto p-7">
    <!-- Header -->
    <div class="flex items-center gap-2.5 mb-1">
      <div
        class="w-8 h-8 rounded-full border-2 border-border shrink-0 flex items-center justify-center font-serif font-semibold text-sm"
        :class="avatarClass"
        :style="{ color: getCharColor(character.colorClass) }"
      >
        {{ character.emoji }}
      </div>
      <span class="font-serif text-xl font-semibold" :style="{ color: getCharColor(character.colorClass) }">
        {{ character.name }}
      </span>
      <span class="text-text3 text-sm font-light">的 Skills 配置</span>
    </div>
    <div class="text-sm text-text3 mb-6">
      {{ character.role }} · 在此配置角色人设、对话风格与快捷话题
    </div>

    <!-- Info strip -->
    <div class="bg-gold/5 border border-gold/20 rounded-xl px-4 py-3 mb-5 text-xs text-gold-2 leading-relaxed flex gap-2.5">
      <div class="text-base shrink-0 mt-0.5">✦</div>
      <div>Skills 是发送给 AI 的系统提示（System Prompt），用于定义角色的性格、说话风格与行为边界。开启 Skills 后，角色将按照你设置的人设进行对话。</div>
    </div>

    <!-- Cards -->
    <BasicInfoCard v-model="form" />
    <SkillToggleCard v-model="form" />
    <SystemPromptCard v-model="form" />
    <SuggestionsCard v-model="form" />
    <ApiConfigCard v-model="form" />

    <!-- Danger Zone -->
    <div class="bg-panel/70 border border-danger/15 rounded-xl px-6 py-5 mb-5">
      <div class="flex items-center justify-between mb-3">
        <div class="text-sm font-medium text-text2 tracking-wide flex items-center gap-1.5">
          <span>⚠</span> 重置区域
        </div>
      </div>
      <div class="text-xs text-text3 mb-3 leading-relaxed">
        将该角色的所有配置恢复为默认预设，同时清空聊天记录。此操作不可撤销。
      </div>
      <div class="flex gap-2.5 items-center">
        <button
          class="px-5 py-2 rounded-xl text-sm font-sans cursor-pointer transition-all duration-200 border bg-transparent border-danger/30 text-danger hover:bg-danger/10"
          @click="handleReset"
        >
          重置为默认设置
        </button>
        <button
          class="px-5 py-2 rounded-xl text-sm font-sans cursor-pointer transition-all duration-200 border border-border bg-transparent text-text2 hover:bg-white/5 hover:text-text"
          @click="handleClearHistory"
        >
          仅清空聊天记录
        </button>
      </div>
    </div>

    <!-- Save actions -->
    <div class="flex gap-2.5 items-center pb-10">
      <button
        class="px-5 py-2.5 rounded-xl text-sm font-sans cursor-pointer transition-all duration-200 border shadow-card hover:shadow-btn-hover hover:-translate-y-0.5 bg-gradient-to-br from-accent-2 to-purple-600 border-accent-2/50 text-white"
        @click="handleSave"
      >
        保存配置
      </button>
      <button
        class="px-5 py-2.5 rounded-xl text-sm font-sans cursor-pointer transition-all duration-200 border border-border bg-transparent text-text2 hover:bg-white/5 hover:text-text"
        @click="goToChat"
      >
        前往聊天预览 →
      </button>
      <div
        class="text-xs text-success flex items-center gap-1.5 opacity-0 transition-opacity duration-300"
        :class="{ 'opacity-100': showToast }"
      >
        <span class="font-semibold">✓</span> {{ toastMessage }}
      </div>
    </div>
  </div>
</template>
