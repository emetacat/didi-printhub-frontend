<script setup>
import { onMounted, nextTick } from 'vue'
import { createIcons, icons } from 'lucide'
import TheHeader from './components/TheHeader.vue'
import TheToast from './components/TheToast.vue'

onMounted(() => nextTick(() => createIcons({ icons })))
</script>

<template>
  <div class="flex flex-col min-h-screen relative">
    <!-- 修正: z-[1] -> z-1 -->
    <canvas
      id="effect-canvas"
      class="fixed inset-0 pointer-events-none z-1"></canvas>
    <TheToast />
    <TheHeader />
    <!-- 修正: flex-grow -> grow -->
    <main class="grow transition-colors duration-200 relative z-10">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
  </div>
</template>
