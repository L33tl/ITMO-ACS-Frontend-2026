import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useAuthStore } from '@/stores/auth'

export function useAuth() {
  const store = useAuthStore()
  const { token, user } = storeToRefs(store)

  const isAuthed = computed(() => !!token.value)

  return {
    token,
    user,
    isAuthed,
    login: (credentials) => store.login(credentials),
    register: (payload) => store.register(payload),
    logout: () => store.logout(),
  }
}
