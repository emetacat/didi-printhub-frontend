import { ref, reactive } from 'vue'

// Global Singleton State
const currentUser = ref(null)
const userAddresses = ref([
  {
    id: 1,
    name: 'User',
    phone: '138****0000',
    detail: 'North Dorm 5, 302',
    isDefault: true,
  },
])

const login = (role, identifier) => {
  if (role === 'OWNER') {
    currentUser.value = {
      role: 'OWNER',
      status: 'PENDING',
      name: 'My Print Shop',
    }
  } else if (role === 'ADMIN') {
    currentUser.value = { role: 'ADMIN', name: 'Admin' }
  } else {
    currentUser.value = { role: 'USER', name: 'User 001' }
  }
}

const logout = () => {
  currentUser.value = null
}

export const useAuthStore = () => {
  return {
    currentUser,
    userAddresses,
    login,
    logout,
  }
}
