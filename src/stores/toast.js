import { reactive } from 'vue'

const toastState = reactive({ show: false, msg: '', type: 'success' })

export const useToast = () => {
  const showToast = (msg, type = 'success') => {
    toastState.msg = msg
    toastState.type = type
    toastState.show = true
    setTimeout(() => {
      toastState.show = false
    }, 3000)
  }

  return {
    toast: toastState,
    showToast,
  }
}
