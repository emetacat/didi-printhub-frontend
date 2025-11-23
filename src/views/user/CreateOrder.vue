<script setup>
import { reactive, ref, computed, onMounted, nextTick } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { t } from '../../utils/i18n'
import { useToast } from '../../stores/toast'
import { createIcons, icons } from 'lucide'

const router = useRouter()
const route = useRoute()
const { showToast } = useToast()

const orderStep = ref(1)
const orderForm = reactive({
  file: null,
  pages: 0,
  copies: 1,
  isColor: false,
  duplex: false,
  paperSize: 'A4',
  nUp: 1,
  delivery: false,
})

const nextStep = () => {
  if (orderStep.value < 3) orderStep.value++
  else {
    showToast('Order Submitted!')
    router.push('/user/home')
  }
}

onMounted(() => nextTick(() => createIcons({ icons })))
</script>

<template>
  <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-32">
    <div class="flex items-center justify-between mb-8">
      <button
        @click="router.back()"
        class="text-sm text-gray-500 hover:text-gray-900 flex items-center">
        <i data-lucide="arrow-left" class="w-4 h-4 mr-1"></i> {{ t('cancel') }}
      </button>
      <h2 class="font-bold text-lg">{{ t('new_order') }}</h2>
      <div class="w-10"></div>
    </div>

    <div
      class="bg-white dark:bg-dark-surface border border-gray-200 dark:border-dark-border rounded-3xl p-8 shadow-lg min-h-[400px]">
      <p class="text-center text-gray-500 mt-10">
        Step {{ orderStep }}: Form content placeholder
      </p>
    </div>

    <div class="flex justify-end gap-4 mt-6">
      <button
        v-if="orderStep > 1"
        @click="orderStep--"
        class="px-6 py-3 border rounded-xl">
        {{ t('prev_step') }}
      </button>
      <button
        @click="nextStep"
        class="px-8 py-3 bg-gray-900 text-white rounded-xl font-bold">
        {{ orderStep === 3 ? t('pay_submit') : t('next_step') }}
      </button>
    </div>
  </div>
</template>
