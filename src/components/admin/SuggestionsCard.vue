<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Character } from '@/types/character'

const form = defineModel<Character>()

const localSuggestions = ref<string[]>([])

watch(() => form.value?.suggestions, (newVal) => {
  if (newVal) {
    localSuggestions.value = [...newVal]
  }
}, { immediate: true, deep: true })

function addSuggestion() {
  if (localSuggestions.value.length >= 6) return
  localSuggestions.value.push('')
  updateForm()
}

function removeSuggestion(index: number) {
  localSuggestions.value.splice(index, 1)
  updateForm()
}

function updateSuggestion(index: number, value: string) {
  localSuggestions.value[index] = value
  updateForm()
}

function updateForm() {
  if (form.value) {
    form.value.suggestions = localSuggestions.value.filter(s => s.trim())
  }
}
</script>

<template>
  <div class="bg-panel/70 border border-border rounded-xl px-6 py-5 mb-5" v-if="form">
    <div class="flex items-center justify-between mb-3">
      <div class="text-sm font-medium text-text2 tracking-wide flex items-center gap-1.5">
        <span>💬</span> 快捷话题
      </div>
    </div>

    <div class="text-xs text-text3 mb-3 leading-relaxed">
      在聊天界面显示的快捷话题按钮，点击可快速发送。最多支持6条。
    </div>

    <div class="flex flex-col gap-2">
      <div
        v-for="(_, index) in localSuggestions"
        :key="index"
        class="flex gap-2 items-center"
      >
        <input
          :value="localSuggestions[index]"
          class="flex-1 bg-bg/80 border border-border rounded-xl px-3 py-2 text-text text-sm font-sans transition-colors duration-200 tracking-wide placeholder:text-text3 focus:border-accent-2/40"
          style="box-shadow: var(--shadow-focus)"
          placeholder="话题内容"
          @input="updateSuggestion(index, ($event.target as HTMLInputElement).value)"
        >
        <button
          class="w-8 h-8 rounded-lg border border-danger/25 bg-transparent text-danger cursor-pointer text-sm flex items-center justify-center transition-all duration-200 shrink-0 hover:bg-danger/10"
          @click="removeSuggestion(index)"
        >
          ×
        </button>
      </div>
    </div>

    <button
      v-if="localSuggestions.length < 6"
      class="w-full mt-2 text-xs text-accent border border-dashed border-accent-2/30 bg-transparent py-2 rounded-lg cursor-pointer font-sans transition-all duration-200 hover:bg-accent-2/5 hover:border-accent-2/50"
      @click="addSuggestion"
    >
      ＋ 添加话题
    </button>
  </div>
</template>
