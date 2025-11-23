<script setup>
import { onMounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { t } from '../utils/i18n'
import { createIcons, icons } from 'lucide'
import { useParticles } from '../composables/useParticles'
import { ref } from 'vue'

const router = useRouter()
const isActive = ref(true)
useParticles(isActive)

onMounted(() => nextTick(() => createIcons({ icons })))

const go = (path, query) => router.push({ path, query })
</script>

<template>
  <div
    class="relative z-10 min-h-[calc(100vh-64px)] flex flex-col justify-center">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32 text-center">
      <div
        class="inline-flex items-center px-4 py-1.5 rounded-full border border-blue-200/60 bg-white/50 dark:bg-white/10 text-blue-700 dark:text-blue-300 text-xs font-bold mb-8 backdrop-blur-sm shadow-sm animate-float">
        <i data-lucide="sparkles" class="w-3 h-3 mr-2 text-pink-500"></i>
        Powered by Gemini AI
      </div>
      <!-- 修正: bg-gradient-to-r -> bg-linear-to-r -->
      <h1
        class="text-5xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-linear-to-r from-gray-900 via-blue-800 to-gray-900 dark:from-white dark:via-blue-200 dark:to-white mb-8 leading-tight">
        {{ t('landing_title') }}
      </h1>
      <p
        class="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-12 leading-relaxed opacity-90">
        {{ t('landing_subtitle') }}
      </p>

      <div class="flex flex-col sm:flex-row justify-center gap-6 items-center">
        <button
          @click="go('/auth', { role: 'USER' })"
          class="group w-full sm:w-auto px-8 py-4 text-lg bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold rounded-2xl hover:bg-gray-800 transition-all shadow-xl flex items-center justify-center">
          <span
            class="bg-white/20 p-1.5 rounded-lg mr-3 group-hover:rotate-12 transition-transform"
            ><i data-lucide="printer" class="w-5 h-5"></i
          ></span>
          {{ t('action_print') }}
        </button>
        <button
          @click="go('/auth', { role: 'OWNER' })"
          class="group w-full sm:w-auto px-8 py-4 text-lg bg-white/80 dark:bg-dark-surface/50 border border-gray-200 dark:border-dark-border text-gray-700 dark:text-gray-200 font-bold rounded-2xl hover:bg-white transition-all shadow-md flex items-center justify-center">
          <span
            class="bg-gray-100 dark:bg-gray-700 p-1.5 rounded-lg mr-3 group-hover:-rotate-12 transition-transform"
            ><i data-lucide="store" class="w-5 h-5"></i
          ></span>
          {{ t('action_owner') }}
        </button>
      </div>
      <div
        class="mt-24 opacity-60 hover:opacity-100 transition-opacity duration-300">
        <button
          @click="go('/auth', { role: 'ADMIN' })"
          class="text-xs font-medium text-gray-500 hover:text-gray-800 dark:hover:text-gray-200 flex items-center justify-center mx-auto px-4 py-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
          <i data-lucide="shield" class="w-3 h-3 mr-1.5"></i>
          {{ t('admin_portal') }}
        </button>
      </div>
    </div>
  </div>
</template>
