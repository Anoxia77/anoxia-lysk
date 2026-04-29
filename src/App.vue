<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import TopNav from '@/components/layout/TopNav.vue'

const route = useRoute()
const router = useRouter()

const currentPath = computed(() => route.path)

function navigateTo(path: string) {
  router.push(path)
}
</script>

<template>
  <div class="h-screen flex flex-col relative">
    <TopNav :current-path="currentPath" @navigate="navigateTo" />
    <main class="flex-1 relative z-[1] overflow-hidden">
      <router-view />
    </main>
  </div>
</template>
