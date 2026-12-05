import { defineStore } from 'pinia'
import { authApi } from '@/api'
import { getSession, setSession, clearSession } from '@/utils/storage'

export const useAuthStore = defineStore('auth', {
  state: () => {
    const session = getSession()
    return {
      token: session ? session.access_token : null,
      user: session ? session.user : null,
    }
  },

  getters: {
    isAuthed: (state) => !!state.token,
    displayName: (state) => (state.user ? state.user.full_name : ''),
  },

  actions: {
    applySession(session) {
      this.token = session.access_token
      this.user = session.user
      setSession(session)
    },

    async login(credentials) {
      const session = await authApi.login(credentials)
      this.applySession(session)
      return session
    },

    async register(payload) {
      const session = await authApi.register(payload)
      this.applySession(session)
      return session
    },

    logout() {
      this.token = null
      this.user = null
      clearSession()
    },
  },
})
