<script setup>
import { ref, computed, onMounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { t } from '../../utils/i18n'
import { MOCK_SHOPS } from '../../utils/constants'
import { createIcons, icons } from 'lucide'

const router = useRouter()
const searchText = ref('')

const filteredShops = computed(() => {
  if (!searchText.value) return MOCK_SHOPS
  return MOCK_SHOPS.filter((s) =>
    s.name.toLowerCase().includes(searchText.value.toLowerCase())
  )
})

onMounted(() => nextTick(() => createIcons({ icons })))
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 md:pb-8">
    <!-- Quick Print Card -->
    <!-- 修正: bg-gradient-to-br -> bg-linear-to-br -->
    <div
      class="mb-10 bg-linear-to-br from-gray-900 to-gray-800 dark:from-gray-800 dark:to-black rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden group cursor-pointer"
      @click="router.push('/order/create?mode=system')">
      <div
        class="absolute right-0 top-0 w-64 h-64 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-white/15 transition duration-500"></div>
      <div
        class="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div
            class="inline-flex items-center px-3 py-1 rounded-full bg-white/20 text-xs font-bold mb-3 backdrop-blur-sm border border-white/10">
            <i data-lucide="zap" class="w-3 h-3 mr-1 text-yellow-300"></i>
            {{ t('feature_quick_print') }}
          </div>
          <h2 class="text-3xl font-bold mb-2">
            {{ t('system_dispatch_title') }}
          </h2>
          <p class="text-gray-300 max-w-lg">{{ t('system_dispatch_desc') }}</p>
        </div>
        <button
          class="bg-white text-gray-900 px-6 py-3 rounded-xl font-bold hover:bg-gray-100 transition shadow-lg flex items-center self-start md:self-center whitespace-nowrap transform group-hover:scale-105 duration-200">
          {{ t('start_quick_print') }}
          <i data-lucide="arrow-right" class="w-4 h-4 ml-2"></i>
        </button>
      </div>
    </div>

    <!-- Shop List -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="shop in filteredShops"
        :key="shop.id"
        class="group bg-white/60 dark:bg-dark-surface border border-gray-200/50 dark:border-dark-border rounded-2xl p-5 cursor-pointer hover:border-primary-500/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 backdrop-blur-sm">
        <div class="flex justify-between items-start mb-4">
          <div>
            <h3
              class="font-bold text-lg text-gray-900 dark:text-white group-hover:text-primary-600 transition-colors">
              {{ shop.name }}
            </h3>
            <p
              class="text-sm text-gray-500 dark:text-gray-400 mt-1 flex items-center">
              <i data-lucide="map-pin" class="w-3 h-3 mr-1"></i>
              {{ shop.address }}
            </p>
          </div>
          <div class="flex flex-col items-end">
            <span
              class="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs px-2 py-1 rounded-lg font-bold"
              >{{ shop.rating }} ★</span
            >
            <span class="text-xs text-gray-400 mt-1"
              >{{ shop.distance }}km</span
            >
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
