<script setup>
import {
  ref,
  reactive,
  computed,
  watch,
  onMounted,
  nextTick,
  onUnmounted,
} from 'vue'
import { createIcons, icons } from 'lucide'

// --- I18n Data ---
const MESSAGES = {
  'zh-CN': {
    landing_title: '校园云打印，从未如此简单',
    landing_subtitle:
      '无需排队，无需U盘。连接全校打印店，随时随地上传文档，到店即取或送货上门。',
    role_user: '用户',
    role_owner: '店主',
    role_admin: '管理员',
    action_print: '我要打印',
    action_owner: '我是店主',
    login: '登录',
    register: '注册',
    start_printing: '开始打印',
    nickname: '昵称',
    shop_name: '店铺名称',
    default_address: '默认地址',
    optional: '选填',
    address_placeholder: '例如：北区5号楼302',
    contact_name: '联系人姓名',
    contact_phone: '联系电话',
    address_detail: '详细地址',
    feature_quick_print: '极速打印',
    system_dispatch_title: '一键下单 (系统派单)',
    system_dispatch_desc: '上传文件，系统自动分配最近的高分店铺。',
    start_quick_print: '立即开始',
    nearby_shops: '自主选择店铺',
    search_placeholder: '搜索店铺名称或地址...',
    delivery_support: '支持配送',
    black_white: '黑白',
    tab_home: '首页',
    tab_orders: '订单',
    tab_profile: '我的',
    back: '返回',
    announcement: '店铺公告',
    select_device: '选择设备',
    select: '选择',
    new_order: '创建订单',
    system_dispatch: '系统分配',
    drag_drop: '点击或拖拽文件到此处',
    detected_pages: '识别页数',
    color_mode: '色彩',
    duplex: '双面打印',
    copies: '份数',
    self_pickup: '到店自提',
    delivery: '送货上门',
    free: '免费',
    delivery_fee: '配送费',
    select_address: '选择收货地址',
    no_address_tip: '暂无保存地址，请手动输入',
    contact_placeholder: '联系人电话',
    total: '总计',
    prev_step: '上一步',
    next_step: '下一步',
    pay_submit: '支付并提交',
    my_orders: '我的订单',
    view_details: '查看详情',
    logout: '退出登录',
    address_manage: '地址管理',
    add_address: '新增',
    add_new_address: '添加新地址',
    set_as_default: '设为默认地址',
    save: '保存',
    cancel: '取消',
    no_address_data: '您还没有添加地址',
    default: '默认',
    set_default: '设为默认',
    shop_dashboard: '店铺工作台',
    shop_settings: '店铺信息',
    shop_address: '店铺地址',
    edit: '编辑',
    review_pending_title: '审核中',
    today_income: '今日收入',
    pending_orders: '待处理',
    admin_portal: '管理员后台',
    no_pending_approvals: '暂无待办事项',
    ai_advisor_title: 'AI 智能打印顾问',
    ai_advisor_placeholder: '描述文件类型...',
    ai_ask_btn: '建议',
    ai_apply_btn: '应用',
    ai_suggested: '建议',
    upload_success: '文件准备就绪',
    paper_size: '纸张类型',
    n_up: '打印规格 (缩印)',
    n_up_1: '默认 (每页1版)',
    n_up_suffix: '版/页',
    page_range: '打印范围',
    range_all: '全部页面',
    range_custom: '自定义页码',
    pages: '页',
    preview_print: '生成预览',
    preview_title: '打印效果预览',
    preview_disclaimer: '* 示意图仅供参考，具体以实物为准',
    duplex_side: '双面翻转',
    phone: '手机号码',
    username: '用户名',
    password: '密码',
    register_submit: '立即注册',
    login_submit: '登 录',
    back_to_login: '已有账号？去登录',
    create_account: '没有账号？去注册',
    welcome_back: '欢迎回来',
    create_account_desc: '填写信息以完成注册',
  },
  en: {
    landing_title: 'Campus Printing Simplified',
    landing_subtitle: 'Skip the line. Connect with campus print shops.',
    role_user: 'User',
    role_owner: 'Owner',
    role_admin: 'Admin',
    action_print: 'I want to print',
    action_owner: 'I am a Shop Owner',
    login: 'Login',
    register: 'Sign Up',
    start_printing: 'Start Printing',
    nickname: 'Nickname',
    shop_name: 'Shop Name',
    default_address: 'Default Address',
    optional: 'Optional',
    address_placeholder: 'e.g. Dorm 5, Room 302',
    contact_name: 'Contact Name',
    contact_phone: 'Phone',
    address_detail: 'Detailed Address',
    feature_quick_print: 'Quick Print',
    system_dispatch_title: 'System Dispatch',
    system_dispatch_desc: 'Auto-assign nearest top-rated shop.',
    start_quick_print: 'Start Now',
    nearby_shops: 'Select Shop Manually',
    search_placeholder: 'Search shop...',
    delivery_support: 'Delivery',
    black_white: 'B&W',
    tab_home: 'Home',
    tab_orders: 'Orders',
    tab_profile: 'Profile',
    back: 'Back',
    announcement: 'Announcement',
    select_device: 'Select Printer',
    select: 'Select',
    new_order: 'New Order',
    system_dispatch: 'System Dispatch',
    drag_drop: 'Click or drag file',
    detected_pages: 'Pages',
    color_mode: 'Color Mode',
    duplex: 'Duplex',
    copies: 'Copies',
    self_pickup: 'Self Pickup',
    delivery: 'Delivery',
    free: 'Free',
    delivery_fee: 'Delivery Fee',
    select_address: 'Select Address',
    no_address_tip: 'No saved address, enter manually',
    contact_placeholder: 'Contact Phone',
    total: 'Total',
    prev_step: 'Back',
    next_step: 'Next',
    pay_submit: 'Pay & Submit',
    my_orders: 'My Orders',
    view_details: 'Details',
    logout: 'Logout',
    address_manage: 'Manage Addresses',
    add_address: 'Add',
    add_new_address: 'Add New Address',
    set_as_default: 'Set as Default',
    save: 'Save',
    cancel: 'Cancel',
    no_address_data: 'No saved addresses',
    default: 'Default',
    set_default: 'Set Default',
    shop_dashboard: 'Shop Dashboard',
    shop_settings: 'Shop Info',
    shop_address: 'Address',
    edit: 'Edit',
    review_pending_title: 'Under Review',
    today_income: 'Today Income',
    pending_orders: 'Pending',
    admin_portal: 'Admin Portal',
    no_pending_approvals: 'No pending items',
    ai_advisor_title: 'AI Smart Advisor',
    ai_advisor_placeholder: 'Describe file...',
    ai_ask_btn: 'Ask',
    ai_apply_btn: 'Apply',
    ai_suggested: 'Suggested',
    upload_success: 'File ready',
    paper_size: 'Paper Size',
    n_up: 'Layout (N-Up)',
    n_up_1: 'Standard (1-Up)',
    n_up_suffix: '-Up',
    page_range: 'Page Range',
    range_all: 'All Pages',
    range_custom: 'Custom',
    pages: 'pgs',
    preview_print: 'Preview',
    preview_title: 'Print Preview',
    preview_disclaimer: '* Simulation only',
    duplex_side: 'Duplex',
    phone: 'Phone Number',
    username: 'Username',
    password: 'Password',
    register_submit: 'Register',
    login_submit: 'Login',
    back_to_login: 'Back to Login',
    create_account: 'No account? Register',
    welcome_back: 'Welcome Back',
    create_account_desc: 'Fill in details to register',
  },
}

// --- Mock Data ---
const MOCK_SHOPS = [
  {
    id: 's1',
    name: 'A+ Campus Print',
    address: 'North Canteen 2F',
    distance: 0.5,
    rating: 4.8,
    delivery: true,
    deliveryFee: 2,
    priceBlack: 0.1,
  },
  {
    id: 's2',
    name: 'Speedy Print Shop',
    address: 'Library East Wing',
    distance: 1.2,
    rating: 4.5,
    delivery: false,
    deliveryFee: 0,
    priceBlack: 0.15,
  },
]
const SYSTEM_DISPATCH_SHOP = {
  id: 'sys',
  name: 'System Assigned',
  address: 'Nearest Available',
  delivery: true,
  deliveryFee: 3,
  priceBlack: 0.1,
}
const MOCK_PRINTERS = [
  {
    id: 'p1',
    name: 'HP LaserJet Pro',
    type: 'Laser',
    color: false,
    paper: 'A4',
    priceB: 0.1,
  },
  {
    id: 'p2',
    name: 'Canon iR Advance C55',
    type: 'Inkjet',
    color: true,
    paper: 'A4/A3',
    priceB: 0.2,
    priceC: 1.0,
  },
]
const SYSTEM_PRINTER = {
  id: 'sys_p',
  name: 'Standard Printer',
  type: 'Laser',
  color: true,
  priceB: 0.1,
  priceC: 0.5,
}
const MOCK_OWNER_ORDERS = [
  {
    id: '8823',
    file: 'Final_Thesis.pdf',
    pages: 45,
    copies: 1,
    color: false,
    price: 4.5,
  },
  {
    id: '9912',
    file: 'Poster_Design.jpg',
    pages: 1,
    copies: 5,
    color: true,
    price: 15.0,
  },
]
const MOCK_ADMIN_APPS = [
  {
    id: 'a1',
    name: 'South Gate Print',
    owner: 'John Doe',
    phone: '13900000001',
  },
  {
    id: 'a2',
    name: 'Dorm Service Point',
    owner: 'Jane Smith',
    phone: '13900000002',
  },
]

// State
const currentLang = ref('zh-CN')
const isDark = ref(false)
const currentPage = ref('landing')
const currentUser = ref(null)
const isMobile = ref(false)

// Address
const userAddresses = ref([
  {
    id: 1,
    name: 'User',
    phone: '138****0000',
    detail: 'North Dorm 5, 302',
    isDefault: true,
  },
])
const showAddressModal = ref(false)
const newAddress = reactive({
  name: '',
  phone: '',
  detail: '',
  isDefault: false,
})

// Auth
const authForm = reactive({
  role: 'USER',
  identifier: '',
  password: '',
  isRegister: false,
  isAdmin: false,
  nickname: '',
  address: '',
})

// Order
const searchText = ref('')
const selectedShop = ref(null)
const selectedPrinter = ref(null)
const orderStep = ref(1)
const orderForm = reactive({
  isColor: false,
  duplex: false,
  copies: 1,
  file: null,
  pages: 0,
  delivery: false,
  address: '',
  contact: '',
  paperSize: 'A4',
  rangeType: 'all',
  rangeStart: 1,
  rangeEnd: 1,
  nUp: 1,
})
const isSystemDispatch = ref(false)
const showPreview = ref(false)

// AI
const isLoadingAI = ref(false)
const advisorPrompt = ref('')
const aiSuggestion = ref(null)
const toast = reactive({ show: false, msg: '', type: 'success' })

// Owner/Admin Lists (added missing refs from original code)
const mockOrders = ref(MOCK_OWNER_ORDERS)
const userOrders = ref([
  {
    id: '8823',
    shopName: 'A+ Print',
    file: 'Thesis.pdf',
    status: 'Completed',
    price: 4.5,
  },
])
const pendingApps = ref(MOCK_ADMIN_APPS)

// --- 动效逻辑 (Visual Effects) ---
let animationFrameId
let particles = []

const initEffects = () => {
  const canvas = document.getElementById('effect-canvas')
  if (!canvas) return
  const ctx = canvas.getContext('2d')

  // Resize
  const resize = () => {
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
  }
  window.addEventListener('resize', resize)
  resize()

  // Particle Class
  class Particle {
    constructor(x, y, type = 'trail') {
      this.x = x
      this.y = y
      this.size = type === 'burst' ? Math.random() * 4 + 2 : Math.random() * 3
      this.speedX =
        type === 'burst' ? Math.random() * 6 - 3 : Math.random() * 2 - 1
      this.speedY =
        type === 'burst' ? Math.random() * 6 - 3 : Math.random() * 2 - 1
      this.color = `hsl(${Math.random() * 60 + 180}, 100%, 70%)` // Blue to Purple
      if (Math.random() > 0.5)
        this.color = `hsl(${Math.random() * 60 + 300}, 100%, 70%)` // Pink
      this.life = 100
    }
    update() {
      this.x += this.speedX
      this.y += this.speedY
      this.life -= 2
      this.size *= 0.95
    }
    draw() {
      ctx.fillStyle = this.color
      ctx.globalAlpha = this.life / 100
      ctx.beginPath()
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  // Loop
  const animate = () => {
    if (currentPage.value !== 'landing') {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      animationFrameId = requestAnimationFrame(animate) // Keep loop running to check currentPage
      return
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    for (let i = 0; i < particles.length; i++) {
      particles[i].update()
      particles[i].draw()
      if (particles[i].life <= 0 || particles[i].size < 0.1) {
        particles.splice(i, 1)
        i--
      }
    }
    animationFrameId = requestAnimationFrame(animate)
  }
  animate()

  // Listeners
  const onMove = (e) => {
    if (currentPage.value !== 'landing') return
    for (let i = 0; i < 2; i++)
      particles.push(new Particle(e.clientX, e.clientY, 'trail'))
  }
  const onClick = (e) => {
    if (currentPage.value !== 'landing') return
    for (let i = 0; i < 15; i++)
      particles.push(new Particle(e.clientX, e.clientY, 'burst'))
  }

  window.addEventListener('mousemove', onMove)
  window.addEventListener('click', onClick)

  // Cleanup function
  return () => {
    window.removeEventListener('resize', resize)
    window.removeEventListener('mousemove', onMove)
    window.removeEventListener('click', onClick)
    cancelAnimationFrame(animationFrameId)
  }
}

let cleanupEffects = null

onMounted(() => {
  isMobile.value = window.innerWidth < 768
  window.addEventListener(
    'resize',
    () => (isMobile.value = window.innerWidth < 768)
  )
  const savedTheme = localStorage.getItem('theme')
  if (
    savedTheme === 'dark' ||
    (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)
  ) {
    isDark.value = true
    document.documentElement.classList.add('dark')
  }
  refreshIcons()

  // Start Effects
  nextTick(() => {
    cleanupEffects = initEffects()
  })
})

onUnmounted(() => {
  if (cleanupEffects) cleanupEffects()
})

// Watchers & Methods
// Updated to use the imported createIcons function
const refreshIcons = () => nextTick(() => createIcons({ icons }))
watch(orderStep, refreshIcons)

const t = (key) => (MESSAGES[currentLang.value] || MESSAGES['en'])[key] || key
const showToast = (msg, type = 'success') => {
  toast.msg = msg
  toast.type = type
  toast.show = true
  setTimeout(() => (toast.show = false), 3000)
}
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
const toggleLang = () =>
  (currentLang.value = currentLang.value === 'zh-CN' ? 'en' : 'zh-CN')
const navigateTo = (page) => (currentPage.value = page)

const goHome = () => {
  if (!currentUser.value) currentPage.value = 'landing'
  else if (currentUser.value.role === 'USER') currentPage.value = 'user_home'
  else if (currentUser.value.role === 'OWNER')
    currentPage.value = 'owner_dashboard'
  else currentPage.value = 'admin_dashboard'
}

// --- NEW HELPER ACTIONS to replace inline syntax ---
const actionGoToLogin = () => {
  currentPage.value = 'auth'
  authForm.isRegister = false
  authForm.isAdmin = false
  authForm.role = 'USER'
}

const actionGoToRegister = () => {
  currentPage.value = 'auth'
  authForm.isRegister = true
  authForm.isAdmin = false
  authForm.role = 'USER'
}

const actionStartPrinting = () => {
  currentPage.value = 'auth'
  authForm.isRegister = false
  authForm.isAdmin = false
  authForm.role = 'USER'
}

const actionGoToAdmin = () => {
  currentPage.value = 'auth'
  authForm.isAdmin = true
  authForm.role = 'ADMIN'
  authForm.isRegister = false
}

const actionGoToOwner = () => {
  currentPage.value = 'auth'
  authForm.role = 'OWNER'
  authForm.isAdmin = false
  authForm.isRegister = false
}
// ---------------------------------------------------

const handleLogin = () => {
  if (authForm.isRegister) {
    showToast('Register simulated. Please login.')
    if (authForm.address) {
      userAddresses.value.push({
        id: Date.now(),
        name: authForm.nickname || 'User',
        phone: authForm.identifier,
        detail: authForm.address,
        isDefault: true,
      })
    }
    authForm.isRegister = false
    return
  }
  if (authForm.role === 'OWNER') {
    currentUser.value = {
      role: 'OWNER',
      status: 'PENDING',
      name: 'My Print Shop',
    }
    currentPage.value = 'owner_dashboard'
  } else if (authForm.isAdmin) {
    currentUser.value = { role: 'ADMIN', name: 'Admin' }
    currentPage.value = 'admin_dashboard'
  } else {
    currentUser.value = { role: 'USER', name: 'User 001' }
    currentPage.value = 'user_home'
  }
}

const logout = () => {
  currentUser.value = null
  currentPage.value = 'landing'
  authForm.identifier = ''
  authForm.password = ''
}

const filteredShops = computed(() => {
  if (!searchText.value) return MOCK_SHOPS
  return MOCK_SHOPS.filter((s) =>
    s.name.toLowerCase().includes(searchText.value.toLowerCase())
  )
})
const saveNewAddress = () => {
  if (!newAddress.detail) return showToast('Address required', 'error')
  if (newAddress.isDefault)
    userAddresses.value.forEach((a) => (a.isDefault = false))
  userAddresses.value.push({ ...newAddress, id: Date.now() })
  showAddressModal.value = false
  newAddress.name = ''
  newAddress.phone = ''
  newAddress.detail = ''
  newAddress.isDefault = false
  showToast('Address Saved')
}
const deleteAddress = (id) =>
  (userAddresses.value = userAddresses.value.filter((a) => a.id !== id))
const setAsDefault = (id) =>
  userAddresses.value.forEach((a) => (a.isDefault = a.id === id))
const selectAddress = (addr) => {
  orderForm.address = addr.detail
  orderForm.contact = addr.phone
}
const viewShop = (shop) => {
  selectedShop.value = shop
  currentPage.value = 'shop_detail'
}
const startOrder = (printer) => {
  selectedPrinter.value = printer
  isSystemDispatch.value = false
  resetOrderForm()
  currentPage.value = 'create_order'
}
const startSystemOrder = () => {
  selectedShop.value = SYSTEM_DISPATCH_SHOP
  selectedPrinter.value = SYSTEM_PRINTER
  isSystemDispatch.value = true
  resetOrderForm()
  currentPage.value = 'create_order'
}
const resetOrderForm = () => {
  orderForm.isColor = false
  orderForm.copies = 1
  orderForm.file = null
  orderForm.pages = 0
  orderStep.value = 1
  orderForm.paperSize = 'A4'
  orderForm.rangeType = 'all'
  orderForm.rangeStart = 1
  orderForm.rangeEnd = 1
  orderForm.nUp = 1
  const def = userAddresses.value.find((a) => a.isDefault)
  if (def) {
    orderForm.address = def.detail
    orderForm.contact = def.phone
  }
}
const handleFile = (e) => {
  const file = e.target.files && e.target.files[0]
  if (file && file.name) {
    orderForm.file = file
    orderForm.pages = Math.floor(Math.random() * 20) + 5
    orderForm.rangeEnd = orderForm.pages
  }
}
const cancelOrder = () => {
  if (isSystemDispatch.value) currentPage.value = 'user_home'
  else currentPage.value = 'shop_detail'
}
const nextStep = () => {
  if (orderStep.value === 1) orderStep.value = 2
  else if (orderStep.value === 2) {
    if (!orderForm.file) return showToast('Please upload a file', 'error')
    orderStep.value = 3
  } else {
    showToast(
      isSystemDispatch.value ? 'System Dispatching...' : 'Order Submitted!'
    )
    setTimeout(() => (currentPage.value = 'user_home'), 1000)
  }
}

const calculatedPrice = computed(() => {
  if (!selectedPrinter.value) return { print: 0, delivery: 0, total: 0 }
  let pageCount = orderForm.pages
  if (orderForm.rangeType === 'custom') {
    const start = Math.max(1, orderForm.rangeStart || 1)
    const end = Math.min(orderForm.pages, orderForm.rangeEnd || orderForm.pages)
    pageCount = Math.max(0, end - start + 1)
  }
  const billingSheets = Math.ceil(pageCount / orderForm.nUp)
  const pPrice = orderForm.isColor
    ? selectedPrinter.value.priceC || 1.0
    : selectedPrinter.value.priceB
  let sizeMultiplier =
    orderForm.paperSize === 'A3' ? 2 : orderForm.paperSize === 'B5' ? 0.8 : 1
  const print = pPrice * billingSheets * orderForm.copies * sizeMultiplier
  const delivery =
    orderForm.delivery && selectedShop.value
      ? selectedShop.value.deliveryFee
      : 0
  return { print, delivery, total: print + delivery }
})

const fetchAIAdvice = async () => {
  if (!advisorPrompt.value) return
  isLoadingAI.value = true
  setTimeout(() => {
    aiSuggestion.value = {
      color: false,
      duplex: true,
      reason: 'Thesis papers are usually B&W.',
    }
    isLoadingAI.value = false
  }, 1000)
}
const applyAISettings = () => {
  if (aiSuggestion.value) {
    orderForm.isColor = aiSuggestion.value.color
    orderForm.duplex = aiSuggestion.value.duplex
  }
}

const selectedShopPrinters = computed(() => MOCK_PRINTERS)
const approveApp = (id) => {
  pendingApps.value = pendingApps.value.filter((a) => a.id !== id)
  showToast('Approved')
}
const rejectApp = (id) => {
  pendingApps.value = pendingApps.value.filter((a) => a.id !== id)
  showToast('Rejected')
}
</script>

<template>
  <div class="flex flex-col min-h-screen relative">
    <!-- 动效 Canvas (仅在 Landing Page 激活) -->
    <canvas id="effect-canvas" v-show="currentPage === 'landing'"></canvas>

    <!-- Toast -->
    <transition name="fade">
      <div
        v-if="toast.show"
        class="fixed top-8 left-1/2 transform -translate-x-1/2 z-[100] px-6 py-2 rounded border shadow-sm flex items-center space-x-3 bg-white dark:bg-dark-surface border-gray-200 dark:border-dark-border text-sm font-medium backdrop-blur-md bg-opacity-90">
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

    <!-- Header -->
    <header
      class="sticky top-0 z-50 bg-white/70 dark:bg-dark-bg/80 backdrop-blur-md border-b border-gray-200/50 dark:border-dark-border/50 h-16 transition-all duration-300">
      <div
        class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
        <div class="flex items-center space-x-8">
          <div
            @click="goHome"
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
            <span
              class="font-semibold text-lg tracking-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-pink-600 transition-all duration-300"
              >DiDi PrintHub</span
            >
          </div>
          <nav
            v-if="currentUser && currentUser.role === 'USER'"
            class="hidden md:flex space-x-6 text-sm font-medium text-gray-600 dark:text-gray-400">
            <button
              @click="navigateTo('user_home')"
              :class="{
                'text-primary-600 dark:text-white font-bold':
                  currentPage === 'user_home',
              }"
              class="hover:text-gray-900 dark:hover:text-white transition-colors">
              {{ t('tab_home') }}
            </button>
            <button
              @click="navigateTo('orders_list')"
              :class="{
                'text-primary-600 dark:text-white font-bold':
                  currentPage === 'orders_list',
              }"
              class="hover:text-gray-900 dark:hover:text-white transition-colors">
              {{ t('tab_orders') }}
            </button>
          </nav>
        </div>
        <div class="flex items-center space-x-4">
          <button
            @click="toggleTheme"
            class="p-2 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full">
            <i :data-lucide="isDark ? 'sun' : 'moon'" class="w-5 h-5"></i>
          </button>
          <button
            @click="toggleLang"
            class="p-2 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors text-xs font-bold uppercase w-8 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full">
            {{ (currentLang || 'zh-CN').split('-')[0] }}
          </button>
          <div
            v-if="currentUser"
            class="flex items-center space-x-3 pl-3 border-l border-gray-200 dark:border-dark-border">
            <span
              v-if="!isMobile"
              class="text-sm font-medium text-gray-700 dark:text-gray-300"
              >{{ currentUser.name }}</span
            >
            <button
              @click="navigateTo('user_profile')"
              v-if="currentUser.role === 'USER' && !isMobile"
              class="p-2 text-gray-500 hover:text-primary-600 transition hover:bg-primary-50 dark:hover:bg-gray-800 rounded-full">
              <i data-lucide="user" class="w-5 h-5"></i>
            </button>
            <button
              @click="logout"
              class="text-sm text-gray-500 hover:text-red-600 transition hover:bg-red-50 dark:hover:bg-gray-800 rounded-full p-2">
              <i data-lucide="log-out" class="w-5 h-5"></i>
            </button>
          </div>
          <div v-else class="flex items-center space-x-3">
            <button
              v-if="
                currentPage !== 'auth' ||
                (currentPage === 'auth' && authForm.isRegister)
              "
              @click="actionGoToLogin"
              class="text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
              :class="{ 'hidden md:block': currentPage !== 'auth' }">
              {{ t('login') }}
            </button>
            <button
              v-if="
                currentPage !== 'auth' ||
                (currentPage === 'auth' && !authForm.isRegister)
              "
              @click="actionGoToRegister"
              class="text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
              :class="{ 'hidden md:block': currentPage !== 'auth' }">
              {{ t('register') }}
            </button>
            <button
              v-if="currentPage === 'landing'"
              @click="actionStartPrinting"
              class="px-5 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full text-sm font-bold hover:bg-gray-800 dark:hover:bg-gray-200 transition shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 duration-200">
              {{ t('start_printing') }}
            </button>
          </div>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="flex-grow transition-colors duration-200">
      <transition name="fade" mode="out-in" @after-enter="refreshIcons">
        <!-- 0. Landing Page (Enhanced UI) -->
        <div
          v-if="currentPage === 'landing'"
          key="landing"
          class="relative z-10">
          <div
            class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-32 text-center">
            <div
              class="inline-flex items-center px-4 py-1.5 rounded-full border border-blue-200/60 bg-white/50 dark:bg-white/10 text-blue-700 dark:text-blue-300 text-xs font-bold mb-8 backdrop-blur-sm shadow-sm animate-float">
              <i data-lucide="sparkles" class="w-3 h-3 mr-2 text-pink-500"></i>
              Powered by Gemini AI
            </div>
            <h1
              class="text-5xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 dark:from-white dark:via-blue-200 dark:to-white mb-8 leading-tight">
              {{ t('landing_title') }}
            </h1>
            <p
              class="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-12 leading-relaxed opacity-90">
              {{ t('landing_subtitle') }}
            </p>

            <div
              class="flex flex-col sm:flex-row justify-center gap-6 items-center">
              <button
                @click="actionStartPrinting"
                class="group w-full sm:w-auto px-8 py-4 text-lg bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold rounded-2xl hover:bg-gray-800 dark:hover:bg-gray-100 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 active:scale-95 duration-300 flex items-center justify-center">
                <span
                  class="bg-white/20 p-1.5 rounded-lg mr-3 group-hover:rotate-12 transition-transform">
                  <i data-lucide="printer" class="w-5 h-5"></i>
                </span>
                {{ t('action_print') }}
              </button>
              <button
                @click="actionGoToOwner"
                class="group w-full sm:w-auto px-8 py-4 text-lg bg-white/80 dark:bg-dark-surface/50 border border-gray-200 dark:border-dark-border text-gray-700 dark:text-gray-200 font-bold rounded-2xl hover:bg-white dark:hover:bg-dark-surface transition-all shadow-md hover:shadow-xl hover:-translate-y-1 active:scale-95 duration-300 backdrop-blur-sm flex items-center justify-center">
                <span
                  class="bg-gray-100 dark:bg-gray-700 p-1.5 rounded-lg mr-3 group-hover:-rotate-12 transition-transform">
                  <i data-lucide="store" class="w-5 h-5"></i>
                </span>
                {{ t('action_owner') }}
              </button>
            </div>

            <div
              class="mt-24 opacity-60 hover:opacity-100 transition-opacity duration-300">
              <button
                @click="actionGoToAdmin"
                class="text-xs font-medium text-gray-500 hover:text-gray-800 dark:hover:text-gray-200 flex items-center justify-center mx-auto px-4 py-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <i data-lucide="shield" class="w-3 h-3 mr-1.5"></i>
                {{ t('admin_portal') }}
              </button>
            </div>
          </div>
        </div>

        <!-- 1. Auth Page -->
        <div
          v-else-if="currentPage === 'auth'"
          key="auth"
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
              <p class="mt-2 text-sm text-gray-500">
                {{
                  authForm.isRegister
                    ? t('create_account_desc')
                    : t('welcome_back')
                }}
              </p>
            </div>
            <form class="mt-8 space-y-5" @submit.prevent="handleLogin">
              <div class="space-y-4">
                <div
                  v-if="!authForm.isAdmin"
                  class="grid grid-cols-2 gap-2 p-1.5 bg-gray-100 dark:bg-gray-800/50 rounded-2xl">
                  <button
                    type="button"
                    @click="authForm.role = 'USER'"
                    :class="
                      authForm.role === 'USER'
                        ? 'bg-white dark:bg-dark-surface shadow-sm text-gray-900 dark:text-white font-bold'
                        : 'text-gray-500'
                    "
                    class="py-2.5 text-sm rounded-xl transition-all duration-200">
                    {{ t('role_user') }}
                  </button>
                  <button
                    type="button"
                    @click="authForm.role = 'OWNER'"
                    :class="
                      authForm.role === 'OWNER'
                        ? 'bg-white dark:bg-dark-surface shadow-sm text-gray-900 dark:text-white font-bold'
                        : 'text-gray-500'
                    "
                    class="py-2.5 text-sm rounded-xl transition-all duration-200">
                    {{ t('role_owner') }}
                  </button>
                </div>
                <div class="space-y-4">
                  <div class="relative group">
                    <label
                      class="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1 ml-1"
                      >{{
                        authForm.isAdmin ? t('username') : t('phone')
                      }}</label
                    >
                    <input
                      v-model="authForm.identifier"
                      :type="authForm.isAdmin ? 'text' : 'tel'"
                      required
                      class="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50/50 dark:bg-black/20 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all outline-none"
                      :placeholder="
                        authForm.isAdmin ? 'admin' : '13800123456'
                      " />
                  </div>
                  <div class="relative group">
                    <label
                      class="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1 ml-1"
                      >{{ t('password') }}</label
                    >
                    <input
                      v-model="authForm.password"
                      type="password"
                      required
                      class="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50/50 dark:bg-black/20 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all outline-none" />
                  </div>
                </div>

                <div
                  v-if="authForm.isRegister && !authForm.isAdmin"
                  class="animate-fade space-y-4 pt-2">
                  <div>
                    <label
                      class="block text-xs font-bold text-gray-500 mb-1 ml-1"
                      >{{ t('nickname') }}</label
                    ><input
                      v-model="authForm.nickname"
                      type="text"
                      class="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50/50 dark:bg-black/20 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none" />
                  </div>
                  <div>
                    <label
                      class="block text-xs font-bold text-gray-500 mb-1 ml-1"
                      >{{ t('default_address') }} ({{ t('optional') }})</label
                    ><input
                      v-model="authForm.address"
                      type="text"
                      class="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50/50 dark:bg-black/20 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none"
                      :placeholder="t('address_placeholder')" />
                  </div>
                  <div v-if="authForm.role === 'OWNER'">
                    <div>
                      <label
                        class="block text-xs font-bold text-gray-500 mb-1 ml-1"
                        >{{ t('shop_name') }}</label
                      ><input
                        type="text"
                        class="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50/50 dark:bg-black/20 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none" />
                    </div>
                  </div>
                </div>
              </div>
              <button
                type="submit"
                class="w-full py-3.5 px-4 border border-transparent rounded-xl text-sm font-bold text-white bg-gray-900 dark:bg-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-95 duration-200">
                {{
                  authForm.isRegister ? t('register_submit') : t('login_submit')
                }}
              </button>
            </form>
            <div class="flex justify-between items-center text-sm mt-6">
              <button
                v-if="!authForm.isAdmin"
                @click="authForm.isRegister = !authForm.isRegister"
                class="text-primary-600 hover:text-primary-700 font-bold hover:underline transition-all">
                {{
                  authForm.isRegister ? t('back_to_login') : t('create_account')
                }}
              </button>
              <button
                v-if="!isMobile"
                @click="actionGoToAdmin"
                class="text-gray-400 hover:text-gray-600 ml-auto transition-colors">
                {{
                  authForm.isAdmin
                    ? t('role_user') + ' ' + t('login')
                    : t('admin_portal')
                }}
              </button>
            </div>
          </div>
        </div>

        <!-- ... (Rest of the app remains functionally same, just inherited the better styles) ... -->
        <!-- 2. User Home -->
        <div
          v-else-if="currentPage === 'user_home'"
          key="user_home"
          class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 md:pb-8">
          <div
            class="mb-10 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-gray-800 dark:to-black rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden group cursor-pointer"
            @click="startSystemOrder">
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
                <p class="text-gray-300 max-w-lg">
                  {{ t('system_dispatch_desc') }}
                </p>
              </div>
              <button
                class="bg-white text-gray-900 px-6 py-3 rounded-xl font-bold hover:bg-gray-100 transition shadow-lg flex items-center self-start md:self-center whitespace-nowrap transform group-hover:scale-105 duration-200">
                {{ t('start_quick_print') }}
                <i data-lucide="arrow-right" class="w-4 h-4 ml-2"></i>
              </button>
            </div>
          </div>

          <div
            class="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4 border-b border-gray-200/50 dark:border-dark-border pb-4">
            <h2
              class="text-xl font-bold text-gray-900 dark:text-white flex items-center">
              <i data-lucide="map" class="w-5 h-5 mr-2 text-primary-600"></i>
              {{ t('nearby_shops') }}
            </h2>
            <div class="relative w-full md:w-80">
              <i
                data-lucide="search"
                class="absolute left-3 top-2.5 w-4 h-4 text-gray-400"></i>
              <input
                v-model="searchText"
                type="text"
                :placeholder="t('search_placeholder')"
                class="w-full pl-9 pr-4 py-2 border border-gray-200 dark:border-dark-border rounded-xl bg-white/50 dark:bg-dark-surface text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all" />
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div
              v-for="shop in filteredShops"
              :key="shop.id"
              @click="viewShop(shop)"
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
              <div
                class="flex items-center gap-2 pt-4 border-t border-gray-100 dark:border-dark-border">
                <span
                  v-if="shop.delivery"
                  class="text-xs text-primary-700 dark:text-primary-300 bg-primary-50 dark:bg-primary-900/20 px-2 py-1 rounded-md font-medium"
                  >{{ t('delivery_support') }}</span
                >
                <span
                  class="text-xs text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 px-2 py-1 rounded-md font-medium"
                  >{{ t('black_white') }} ¥{{ shop.priceBlack }}+</span
                >
              </div>
            </div>
          </div>
        </div>

        <!-- 3. Shop Detail -->
        <div
          v-else-if="currentPage === 'shop_detail'"
          key="shop_detail"
          class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 md:pb-8">
          <button
            @click="currentPage = 'user_home'"
            class="mb-6 flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 dark:hover:text-white transition">
            <i data-lucide="arrow-left" class="w-4 h-4 mr-1"></i>
            {{ t('back') }}
          </button>
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div class="lg:col-span-1">
              <div
                class="bg-white dark:bg-dark-surface border border-gray-200 dark:border-dark-border rounded-2xl p-6 sticky top-24 shadow-sm">
                <h2
                  class="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  {{ selectedShop.name }}
                </h2>
                <div
                  class="space-y-3 text-sm text-gray-600 dark:text-gray-400 mb-6">
                  <p class="flex items-center">
                    <i
                      data-lucide="map-pin"
                      class="w-4 h-4 mr-2 opacity-70"></i>
                    {{ selectedShop.address }}
                  </p>
                  <p class="flex items-center">
                    <i data-lucide="clock" class="w-4 h-4 mr-2 opacity-70"></i>
                    09:00 - 22:00
                  </p>
                  <p class="flex items-center">
                    <i data-lucide="phone" class="w-4 h-4 mr-2 opacity-70"></i>
                    138-0000-0000
                  </p>
                </div>
                <div
                  class="p-4 bg-primary-50 dark:bg-primary-900/10 rounded-xl border border-primary-100 dark:border-primary-900/20">
                  <p
                    class="text-xs text-primary-800 dark:text-primary-300 uppercase font-bold mb-2">
                    {{ t('announcement') }}
                  </p>
                  <p class="text-sm text-primary-900 dark:text-primary-200">
                    Exam season special: 10% off for documents over 50 pages.
                  </p>
                </div>
              </div>
            </div>
            <div class="lg:col-span-2 space-y-4">
              <h3 class="font-bold text-lg text-gray-900 dark:text-white mb-4">
                {{ t('select_device') }}
              </h3>
              <div
                v-for="printer in selectedShopPrinters"
                :key="printer.id"
                @click="startOrder(printer)"
                class="bg-white dark:bg-dark-surface border border-gray-200 dark:border-dark-border rounded-2xl p-5 flex items-center justify-between cursor-pointer hover:border-primary-500 transition-all hover:shadow-md group">
                <div class="flex items-center space-x-4">
                  <div
                    class="w-14 h-14 bg-gray-100 dark:bg-gray-800 rounded-2xl flex items-center justify-center text-gray-400 group-hover:text-primary-500 group-hover:bg-primary-50 dark:group-hover:bg-gray-700 transition-colors">
                    <i data-lucide="printer" class="w-7 h-7"></i>
                  </div>
                  <div>
                    <h4 class="font-bold text-gray-900 dark:text-white text-lg">
                      {{ printer.name }}
                    </h4>
                    <div class="flex gap-2 mt-1.5">
                      <span
                        class="text-xs px-2 py-0.5 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 font-medium"
                        >{{ printer.type }}</span
                      ><span
                        v-if="printer.color"
                        class="text-xs px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 font-medium"
                        >Color</span
                      >
                    </div>
                  </div>
                </div>
                <div class="text-right">
                  <p class="font-bold text-gray-900 dark:text-white text-lg">
                    ¥{{ printer.priceB }}
                    <span class="text-xs font-normal text-gray-400">/p</span>
                  </p>
                  <button
                    class="mt-1 text-xs font-bold text-primary-600 hover:underline">
                    {{ t('select') }}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 4. Create Order (Simplified View for Output) -->
        <div
          v-else-if="currentPage === 'create_order'"
          key="create_order"
          class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-32">
          <div class="flex items-center justify-between mb-8">
            <button
              @click="cancelOrder"
              class="text-sm text-gray-500 hover:text-gray-900 dark:hover:text-white flex items-center">
              <i data-lucide="arrow-left" class="w-4 h-4 mr-1"></i>
              {{ t('cancel') }}
            </button>
            <h2 class="font-bold text-lg flex items-center">
              {{ t('new_order')
              }}<span
                v-if="isSystemDispatch"
                class="ml-2 px-2 py-0.5 bg-yellow-100 text-yellow-800 text-xs rounded-full font-normal"
                >{{ t('system_dispatch') }}</span
              >
            </h2>
            <div class="w-10"></div>
          </div>
          <!-- Stepper -->
          <div class="flex items-center justify-center mb-10 space-x-4">
            <div v-for="step in 3" :key="step" class="flex items-center">
              <div
                class="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors"
                :class="
                  orderStep >= step
                    ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-500'
                ">
                {{ step }}
              </div>
              <div
                v-if="step < 3"
                class="w-12 h-1 bg-gray-200 dark:bg-gray-700 mx-2">
                <div
                  class="h-full bg-gray-900 dark:bg-white transition-all duration-300"
                  :style="{ width: orderStep > step ? '100%' : '0%' }"></div>
              </div>
            </div>
          </div>
          <!-- Content -->
          <div
            class="bg-white dark:bg-dark-surface border border-gray-200 dark:border-dark-border rounded-3xl p-8 shadow-lg min-h-[400px]">
            <div v-if="orderStep === 1" class="space-y-6 animate-fade">
              <div
                class="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-2xl p-10 text-center relative hover:bg-gray-50 dark:hover:bg-gray-800/50 hover:border-primary-400 transition-all group">
                <input
                  type="file"
                  @change="handleFile"
                  class="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                <div v-if="!orderForm.file">
                  <i
                    data-lucide="upload-cloud"
                    class="w-12 h-12 text-gray-300 group-hover:text-primary-500 transition-colors mx-auto mb-4"></i>
                  <p class="text-sm font-bold text-gray-700 dark:text-gray-200">
                    {{ t('drag_drop') }}
                  </p>
                  <p class="text-xs text-gray-400 mt-2">
                    PDF, DOCX, PPTX (Max 50MB)
                  </p>
                </div>
                <div v-else>
                  <div
                    class="w-16 h-16 bg-primary-50 dark:bg-primary-900/20 text-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
                    <span class="font-bold text-xs uppercase">{{
                      orderForm.file && orderForm.file.name
                        ? orderForm.file.name.split('.').pop()
                        : 'FILE'
                    }}</span>
                  </div>
                  <p
                    class="font-medium text-gray-900 dark:text-white truncate max-w-xs mx-auto">
                    {{ orderForm.file.name }}
                  </p>
                </div>
              </div>
            </div>
            <div v-else-if="orderStep === 2" class="space-y-6 animate-fade">
              <!-- AI Advisor -->
              <div class="mb-6 p-1 rounded-xl bg-gradient-gemini">
                <div class="bg-white dark:bg-dark-bg rounded-lg p-4">
                  <h3
                    class="flex items-center text-base font-bold text-gray-800 dark:text-white mb-3">
                    <i
                      data-lucide="sparkles"
                      class="w-4 h-4 text-pink-500 mr-2"></i
                    >{{ t('ai_advisor_title') }}
                  </h3>
                  <div class="flex gap-2">
                    <input
                      v-model="advisorPrompt"
                      type="text"
                      :placeholder="t('ai_advisor_placeholder')"
                      class="flex-1 px-3 py-2 text-sm border border-gray-200 dark:border-dark-border rounded-lg bg-gray-50 dark:bg-dark-surface text-gray-900 dark:text-white focus:ring-2 focus:ring-pink-300 outline-none" />
                    <button
                      @click="fetchAIAdvice"
                      :disabled="isLoadingAI || !advisorPrompt"
                      class="px-4 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-sm font-medium rounded-lg hover:opacity-90 flex items-center disabled:opacity-50">
                      <i
                        v-if="isLoadingAI"
                        data-lucide="loader-2"
                        class="w-4 h-4 animate-spin"></i
                      ><i v-else data-lucide="wand-2" class="w-4 h-4"></i>
                    </button>
                  </div>
                  <transition name="fade"
                    ><div
                      v-if="aiSuggestion"
                      class="mt-3 p-3 bg-blue-50 dark:bg-blue-900/10 rounded-lg border border-blue-100 dark:border-blue-800">
                      <p
                        class="text-xs text-blue-800 dark:text-blue-200 mb-2 italic">
                        "{{ aiSuggestion.reason }}"
                      </p>
                      <button
                        @click="applyAISettings"
                        class="text-xs bg-blue-600 text-white px-3 py-1 rounded-md font-bold hover:bg-blue-700 transition">
                        {{ t('ai_apply_btn') }}
                      </button>
                    </div></transition
                  >
                </div>
              </div>
              <!-- Basic Settings -->
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    class="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2"
                    >{{ t('color_mode') }}</label
                  >
                  <div class="flex gap-3">
                    <button
                      @click="orderForm.isColor = false"
                      :class="
                        !orderForm.isColor
                          ? 'ring-2 ring-gray-900 dark:ring-white bg-gray-50 dark:bg-dark-bg'
                          : 'border border-gray-200 dark:border-dark-border'
                      "
                      class="flex-1 py-3 px-4 rounded-xl text-sm font-medium transition-all">
                      {{ t('black_white') }}</button
                    ><button
                      v-if="selectedPrinter?.color !== false"
                      @click="orderForm.isColor = true"
                      :class="
                        orderForm.isColor
                          ? 'ring-2 ring-gray-900 dark:ring-white bg-gray-50 dark:bg-dark-bg'
                          : 'border border-gray-200 dark:border-dark-border'
                      "
                      class="flex-1 py-3 px-4 rounded-xl text-sm font-medium transition-all">
                      {{ t('color') }}
                    </button>
                  </div>
                </div>
                <div>
                  <label
                    class="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2"
                    >{{ t('copies') }}</label
                  >
                  <div class="flex items-center">
                    <button
                      @click="orderForm.copies > 1 && orderForm.copies--"
                      class="w-12 h-12 border border-gray-200 dark:border-dark-border rounded-l-xl hover:bg-gray-50 text-lg font-bold">
                      -</button
                    ><input
                      v-model="orderForm.copies"
                      type="number"
                      class="w-full h-12 border-y border-gray-200 dark:border-dark-border text-center bg-transparent font-mono font-bold text-lg"
                      readonly /><button
                      @click="orderForm.copies++"
                      class="w-12 h-12 border border-gray-200 dark:border-dark-border rounded-r-xl hover:bg-gray-50 text-lg font-bold">
                      +
                    </button>
                  </div>
                </div>
              </div>
              <button
                @click="showPreview = true"
                class="w-full py-3 border border-dashed border-gray-300 rounded-xl text-sm text-gray-500 hover:border-primary-500 hover:text-primary-600 transition flex justify-center items-center">
                <i data-lucide="eye" class="w-4 h-4 mr-2"></i>
                {{ t('preview_print') }}
              </button>
            </div>
            <div v-else-if="orderStep === 3" class="space-y-6 animate-fade">
              <h3 class="text-lg font-bold mb-4">{{ t('confirm_order') }}</h3>
              <div class="grid grid-cols-2 gap-4">
                <label
                  class="cursor-pointer border border-gray-200 dark:border-dark-border rounded-xl p-4 hover:border-gray-400 transition relative overflow-hidden"
                  :class="{
                    'ring-2 ring-gray-900 dark:ring-white bg-gray-50 dark:bg-gray-800':
                      !orderForm.delivery,
                  }">
                  <input
                    type="radio"
                    :value="false"
                    v-model="orderForm.delivery"
                    class="hidden" />
                  <span class="block font-bold text-sm mb-1">{{
                    t('self_pickup')
                  }}</span
                  ><span class="text-xs text-gray-500">{{ t('free') }}</span>
                </label>
                <label
                  class="cursor-pointer border border-gray-200 dark:border-dark-border rounded-xl p-4 hover:border-gray-400 transition"
                  :class="{
                    'ring-2 ring-gray-900 dark:ring-white bg-gray-50 dark:bg-gray-800':
                      orderForm.delivery,
                  }">
                  <input
                    type="radio"
                    :value="true"
                    v-model="orderForm.delivery"
                    class="hidden" />
                  <span class="block font-bold text-sm mb-1">{{
                    t('delivery')
                  }}</span
                  ><span class="text-xs text-gray-500"
                    >+¥{{ selectedShop?.deliveryFee }}</span
                  >
                </label>
              </div>
              <div
                class="border-t border-gray-100 dark:border-dark-border pt-4">
                <div class="flex justify-between items-end">
                  <span class="font-bold text-lg">{{ t('total') }}</span
                  ><span
                    class="font-bold text-3xl text-gray-900 dark:text-white tracking-tight"
                    >¥{{ calculatedPrice.total.toFixed(2) }}</span
                  >
                </div>
              </div>
            </div>
          </div>
          <div class="flex justify-end gap-4 mt-6">
            <button
              v-if="orderStep > 1"
              @click="orderStep--"
              class="px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-xl text-gray-700 dark:text-gray-300 font-bold hover:bg-gray-50 dark:hover:bg-dark-surface transition">
              {{ t('prev_step') }}
            </button>
            <button
              @click="nextStep"
              class="px-8 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-xl font-bold hover:bg-gray-800 dark:hover:bg-gray-200 transition shadow-lg">
              {{ orderStep === 3 ? t('pay_submit') : t('next_step') }}
            </button>
          </div>
        </div>

        <!-- Other sections (Orders, Profile, Owner, Admin) kept functionally same as previous version -->
        <div
          v-else-if="currentPage === 'orders_list'"
          key="orders_list"
          class="max-w-4xl mx-auto px-4 py-8">
          <h2 class="text-2xl font-bold mb-6">{{ t('my_orders') }}</h2>
          <div class="space-y-4">
            <div
              v-for="order in userOrders"
              :key="order.id"
              class="bg-white dark:bg-dark-surface rounded-xl p-4 border border-gray-200 dark:border-dark-border shadow-sm">
              <h4 class="font-bold">{{ order.file }}</h4>
              <p class="text-sm text-gray-500">{{ order.shopName }}</p>
            </div>
          </div>
        </div>
        <div
          v-else-if="currentPage === 'user_profile'"
          key="user_profile"
          class="max-w-3xl mx-auto px-4 py-8">
          <div
            class="bg-white dark:bg-dark-surface rounded-2xl p-6 border border-gray-200 dark:border-dark-border mb-6 flex items-center gap-4">
            <div
              class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
              <i data-lucide="user" class="w-8 h-8 text-gray-400"></i>
            </div>
            <div>
              <h2 class="text-xl font-bold">{{ currentUser.name }}</h2>
              <p>138****0000</p>
            </div>
          </div>
          <button
            @click="logout"
            class="w-full py-3 bg-red-50 text-red-600 rounded-xl font-bold">
            {{ t('logout') }}
          </button>
        </div>
        <div
          v-else-if="currentPage === 'owner_dashboard'"
          key="owner_dashboard"
          class="max-w-7xl mx-auto px-4 py-8">
          <h2 class="text-2xl font-bold mb-6">{{ t('shop_dashboard') }}</h2>
          <div
            class="bg-white dark:bg-dark-surface p-6 rounded-xl border border-gray-200 dark:border-dark-border">
            Stats here...
          </div>
        </div>
        <div
          v-else-if="currentPage === 'admin_dashboard'"
          key="admin_dashboard"
          class="max-w-7xl mx-auto px-4 py-8">
          <h2 class="text-2xl font-bold mb-6">{{ t('admin_portal') }}</h2>
          <div
            class="bg-white dark:bg-dark-surface p-6 rounded-xl border border-gray-200 dark:border-dark-border">
            Admin Panel...
          </div>
        </div>
      </transition>
    </main>
  </div>
</template>
