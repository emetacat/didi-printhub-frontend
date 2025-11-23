<script setup>
import { ref, computed } from 'vue'
import { useAuthStore } from '../stores/auth'
import { currentLang, toggleLang, t } from '../utils/i18n'
import { useRouter, useRoute } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()
const route = useRoute()
const isDark = ref(false)

const toggleTheme = () => {
  isDark.value = !isDark.value
  if (isDark.value) {
    document.documentElement.classList.add('dark')
    localStorage.setItem('theme', 'dark')
  } else {
    document.documentElement.classList.remove('dark')
    localStorage.setItem('theme', 'light')
  }
}

const handleLogout = () => {
  authStore.logout()
  router.push('/')
}

const goToAuth = (type) => {
  router.push({ path: '/auth', query: { mode: type } })
}
</script>

<template>
  <header
    class="sticky top-0 z-50 bg-white/70 dark:bg-dark-bg/80 backdrop-blur-md border-b border-gray-200/50 dark:border-dark-border/50 h-16 transition-all duration-300">
    <div
      class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
      <!-- Logo -->
      <div class="flex items-center space-x-8">
        <div
          @click="router.push('/')"
          class="flex items-center space-x-2 cursor-pointer select-none group">
          <div
            class="w-8 h-8 bg-gray-900 dark:bg-white rounded-lg shadow-lg flex items-center justify-center relative overflow-hidden group-hover:rotate-12 transition-transform duration-300">
            <span
              class="text-white dark:text-gray-900 font-bold text-lg relative z-10"
              >D</span
            >
            <div
              class="absolute inset-0 bg-gradient-gemini opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
          <!-- 修正: bg-gradient-to-r -> bg-linear-to-r -->
          <span
            class="font-semibold text-lg tracking-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-linear-to-r group-hover:from-blue-600 group-hover:to-pink-600 transition-all duration-300"
            >DiDi PrintHub</span
          >
        </div>
        <nav
          v-if="
            authStore.currentUser.value &&
            authStore.currentUser.value.role === 'USER'
          "
          class="hidden md:flex space-x-6 text-sm font-medium text-gray-600 dark:text-gray-400">
          <router-link
            to="/user/home"
            active-class="text-primary-600 dark:text-white font-bold"
            class="hover:text-gray-900 dark:hover:text-white transition-colors"
            >{{ t('tab_home') }}</router-link
          >
          <router-link
            to="/user/orders"
            active-class="text-primary-600 dark:text-white font-bold"
            class="hover:text-gray-900 dark:hover:text-white transition-colors"
            >{{ t('tab_orders') }}</router-link
          >
        </nav>
      </div>

      <!-- Actions -->
      <div class="flex items-center space-x-4">
        <button
          @click="toggleTheme"
          class="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full">
          <i data-lucide="sun" class="w-5 h-5"></i>
        </button>
        <button
          @click="toggleLang"
          class="p-2 text-gray-500 text-xs font-bold uppercase hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full">
          {{ (currentLang || 'zh-CN').split('-')[0] }}
        </button>

        <div
          v-if="authStore.currentUser.value"
          class="flex items-center space-x-3 pl-3 border-l border-gray-200 dark:border-dark-border">
          <span
            class="hidden md:inline text-sm font-medium text-gray-700 dark:text-gray-300"
            >{{ authStore.currentUser.value.name }}</span
          >
          <button
            @click="router.push('/user/profile')"
            class="p-2 hover:bg-primary-50 dark:hover:bg-gray-800 rounded-full">
            <i data-lucide="user" class="w-5 h-5"></i>
          </button>
          <button
            @click="handleLogout"
            class="p-2 hover:bg-red-50 dark:hover:bg-gray-800 rounded-full">
            <i data-lucide="log-out" class="w-5 h-5"></i>
          </button>
        </div>
        <div v-else class="flex items-center space-x-3">
          <button
            v-if="route.path !== '/auth'"
            @click="goToAuth('login')"
            class="text-sm font-medium text-gray-600 hover:text-gray-900">
            {{ t('login') }}
          </button>
          <button
            v-if="route.path !== '/auth'"
            @click="goToAuth('register')"
            class="text-sm font-medium text-gray-600 hover:text-gray-900">
            {{ t('register') }}
          </button>
          <button
            v-if="route.path === '/'"
            @click="goToAuth('login')"
            class="px-5 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full text-sm font-bold hover:shadow-lg transition">
            {{ t('start_printing') }}
          </button>
        </div>
      </div>
    </div>
  </header>
</template>
