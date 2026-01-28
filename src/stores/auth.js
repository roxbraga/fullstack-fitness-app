import { defineStore } from 'pinia'
import api from '../api'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    loading: false
  }),

  actions: {
    async fetchUser() {
      this.loading = true
      try {
        const res = await api.get('/users/getUserDetails')
        this.user = res.data.user
      } finally {
        this.loading = false
      }
    },

    logout() {
      localStorage.removeItem('accessToken')
      this.user = null
    }
  }
})
