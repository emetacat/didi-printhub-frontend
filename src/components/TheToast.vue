<script setup>
import { useToast } from '../stores/toast'
const { toast } = useToast()
</script>

<template>
  <transition name="fade">
    <!-- 修正: z-[100] -> z-100 -->
    <div
      v-if="toast.show"
      class="fixed top-8 left-1/2 transform -translate-x-1/2 z-100 px-6 py-2 rounded border shadow-sm flex items-center space-x-3 bg-white dark:bg-dark-surface border-gray-200 dark:border-dark-border text-sm font-medium backdrop-blur-md bg-opacity-90">
      <div
        :class="toast.type === 'error' ? 'text-red-600' : 'text-primary-600'">
        <i
          :data-lucide="
            toast.type === 'error' ? 'alert-circle' : 'check-circle'
          "
          class="w-5 h-5"></i>
      </div>
      <span>{{ toast.msg }}</span>
    </div>
  </transition>
</template>
