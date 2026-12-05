import { ref } from 'vue'

let seq = 0
const toasts = ref([])

export function pushToast(message, type = 'info') {
  const id = ++seq
  toasts.value.push({ id, message, type })
  setTimeout(() => removeToast(id), 3500)
  return id
}

export function removeToast(id) {
  toasts.value = toasts.value.filter((t) => t.id !== id)
}

export function useToast() {
  return { toasts, push: pushToast, remove: removeToast }
}
