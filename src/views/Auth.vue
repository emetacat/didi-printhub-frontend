<script setup>
import { reactive, onMounted, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { t } from '../utils/i18n'
import { useAuthStore } from '../stores/auth'
import { useToast } from '../stores/toast'
import { createIcons, icons } from 'lucide'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const { showToast } = useToast()

const authForm = reactive({
  role: route.query.role || 'USER',
  identifier: '',
  password: '',
  isRegister: route.query.mode === 'register',
  isAdmin: route.query.role === 'ADMIN',
  nickname: '',
  address: '',
})

const handleLogin = () => {
  if (authForm.isRegister) {
    showToast('Register simulated. Please login.')
    authForm.isRegister = false
    return
  }
  authStore.login(authForm.role, authForm.identifier)
  const redirect =
    authForm.role === 'USER'
      ? '/user/home'
      : authForm.role === 'OWNER'
      ? '/owner'
      : '/admin'
  router.push(redirect)
}

onMounted(() => nextTick(() => createIcons({ icons })))
</script>

<template>
  <div
    class="min-h-[calc(100vh-64px)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
    <div
      class="max-w-md w-full space-y-8 bg-white/80 dark:bg-dark-surface/80 backdrop-blur-xl p-8 rounded-3xl border border-white/20 shadow-2xl">
      <div class="text-center">
        <h2
          class="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
          {{
            authForm.isAdmin
              ? t('role_admin')
              : authForm.role === 'USER'
              ? t('role_user')
              : t('role_owner')
          }}
          {{ authForm.isRegister ? t('register') : t('login') }}
        </h2>
      </div>
      <form class="mt-8 space-y-5" @submit.prevent="handleLogin">
        <!-- Role Switcher -->
        <div
          v-if="!authForm.isAdmin"
          class="grid grid-cols-2 gap-2 p-1.5 bg-gray-100 dark:bg-gray-800/50 rounded-2xl">
          <button
            type="button"
            @click="authForm.role = 'USER'"
            :class="
              authForm.role === 'USER'
                ? 'bg-white dark:bg-dark-surface shadow-sm font-bold'
                : 'text-gray-500'
            "
            class="py-2.5 text-sm rounded-xl transition-all">
            {{ t('role_user') }}
          </button>
          <button
            type="button"
            @click="authForm.role = 'OWNER'"
            :class="
              authForm.role === 'OWNER'
                ? 'bg-white dark:bg-dark-surface shadow-sm font-bold'
                : 'text-gray-500'
            "
            class="py-2.5 text-sm rounded-xl transition-all">
            {{ t('role_owner') }}
          </button>
        </div>

        <!-- Inputs -->
        <div class="space-y-4">
          <div>
            <label
              class="block text-xs font-bold text-gray-500 mb-1 ml-1 uppercase"
              >{{ authForm.isAdmin ? t('username') : t('phone') }}</label
            ><input
              v-model="authForm.identifier"
              class="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50/50 dark:bg-black/20 outline-none focus:ring-2 focus:ring-primary-500"
              required />
          </div>
          <div>
            <label
              class="block text-xs font-bold text-gray-500 mb-1 ml-1 uppercase"
              >{{ t('password') }}</label
            ><input
              v-model="authForm.password"
              type="password"
              class="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50/50 dark:bg-black/20 outline-none focus:ring-2 focus:ring-primary-500"
              required />
          </div>
        </div>

        <!-- Register Extra -->
        <div v-if="authForm.isRegister && !authForm.isAdmin" class="space-y-4">
          <div>
            <label class="block text-xs font-bold text-gray-500 mb-1 ml-1">{{
              t('nickname')
            }}</label
            ><input
              v-model="authForm.nickname"
              class="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50/50 dark:bg-black/20 outline-none focus:ring-2 focus:ring-primary-500" />
          </div>
        </div>

        <button
          type="submit"
          class="w-full py-3.5 px-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-xl text-sm font-bold hover:shadow-lg transition-all">
          {{ authForm.isRegister ? t('register_submit') : t('login_submit') }}
        </button>
      </form>
      <div class="flex justify-between items-center text-sm mt-6">
        <button
          v-if="!authForm.isAdmin"
          @click="authForm.isRegister = !authForm.isRegister"
          class="text-primary-600 font-bold hover:underline">
          {{ authForm.isRegister ? t('back_to_login') : t('create_account') }}
        </button>
      </div>
    </div>
  </div>
</template>
