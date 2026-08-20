import { defineStore } from 'pinia'

const urlAPI = 'http://localhost:3000/api'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: null
  }),
  getters: {
  },
  actions: {
    async register(payload) {
      return fetch(`${urlAPI}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      })
      .then((res) => {
        if (!res.ok) {
          throw new Error('Connexion refusée')
        }

        return res.json()
      })
      .then((res) => {
        this.user = res.user
        this.token = res.token
        localStorage.setItem('token', res.token)

        return true
      })
      .catch((err) => {
        console.log(err)
        return false
  })
      
    },
    async login(payload) {
      return fetch(`${urlAPI}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      })
      .then((res) => {
        if (!res.ok) {
          throw new Error('Connexion refusée')
        }

        return res.json()
      })
      .then((res) => {
        this.user = res.user
        this.token = res.token
        localStorage.setItem('token', res.token)

        return true
      })
      .catch((err) => {
        console.log(err)
        return false
  })
}
  },
})
