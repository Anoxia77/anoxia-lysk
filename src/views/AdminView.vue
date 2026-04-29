<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCharacterStore } from '@/stores/characterStore'
import { useChatStore } from '@/stores/chatStore'
import type { Character } from '@/types/character'
import AdminSidebar from '@/components/admin/AdminSidebar.vue'
import AdminPanel from '@/components/admin/AdminPanel.vue'

const router = useRouter()
const characterStore = useCharacterStore()
const chatStore = useChatStore()

const selectedChar = ref<Character | null>(null)
const saveToast = ref(false)
const toastMessage = ref('配置已保存')

onMounted(() => {
  characterStore.init()
  chatStore.init()
})

function selectCharacter(char: Character) {
  selectedChar.value = char
}

function handleSave(id: string, updates: Partial<Character>) {
  characterStore.updateCharacter(id, updates)
  showToast('配置已保存')
}

function handleReset(id: string) {
  if (confirm(`确定要将「${characterStore.getCharacter(id)?.name}」重置为默认设置吗？`)) {
    characterStore.resetCharacter(id)
    chatStore.clearHistory(id)
    selectedChar.value = characterStore.getCharacter(id) || null
    showToast('已重置为默认设置')
  }
}

function handleClearHistory(id: string) {
  if (confirm(`确定要清空「${characterStore.getCharacter(id)?.name}」的聊天记录吗？`)) {
    chatStore.clearHistory(id)
    showToast('聊天记录已清空')
  }
}

function showToast(message: string) {
  toastMessage.value = message
  saveToast.value = true
  setTimeout(() => {
    saveToast.value = false
  }, 2500)
}

function goToChat(char: Character) {
  handleSave(char.id, char)
  router.push('/chat')
}
</script>

<template>
  <div class="flex h-full">
    <AdminSidebar
      :characters="characterStore.characters"
      :selected-id="selectedChar?.id"
      @select="selectCharacter"
    />

    <AdminPanel
      v-if="selectedChar"
      :character="selectedChar"
      :show-toast="saveToast"
      :toast-message="toastMessage"
      @save="handleSave"
      @reset="handleReset"
      @clear-history="handleClearHistory"
      @go-to-chat="goToChat"
    />

    <div v-else class="flex-1 flex flex-col items-center justify-center gap-3 opacity-50">
      <div class="text-4xl">⚙</div>
      <div class="text-sm text-text3 font-serif">选择左侧角色进行配置</div>
    </div>
  </div>
</template>
