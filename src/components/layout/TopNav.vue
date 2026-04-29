<script setup lang="ts">
defineProps<{
  currentPath: string
}>()

const emit = defineEmits<{
  navigate: [path: string]
}>()
</script>

<template>
  <nav class="relative z-10 flex items-center h-14 px-6 bg-bg/95 border-b border-border2 gap-2 shrink-0">
    <div class="font-serif text-base font-semibold text-gold tracking-widest mr-4" style="text-shadow: 0 0 16px rgba(240,192,96,0.35)">
      深 空 酒 馆
    </div>

    <button
      class="px-4 py-1.5 rounded-lg border border-transparent bg-transparent text-text3 cursor-pointer text-sm font-sans transition-all duration-200 tracking-wide hover:text-text2 hover:bg-white/5"
      :class="{ 'text-accent-3 bg-accent-2/15 border-accent-2/30': currentPath === '/chat' }"
      @click="emit('navigate', '/chat')"
    >
      聊天大厅
    </button>

    <button
      class="px-4 py-1.5 rounded-lg border border-transparent bg-transparent text-text3 cursor-pointer text-sm font-sans transition-all duration-200 tracking-wide hover:text-text2 hover:bg-white/5"
      :class="{ 'text-accent-3 bg-accent-2/15 border-accent-2/30': currentPath === '/admin' }"
      @click="emit('navigate', '/admin')"
    >
      后台管理
    </button>

    <div class="flex-1" />

    <div class="text-xs px-3 py-1 rounded-full bg-accent-2/15 border border-accent-2/30 text-accent tracking-wide">
      ✦ Skills 配置中心
    </div>
  </nav>
</template>
