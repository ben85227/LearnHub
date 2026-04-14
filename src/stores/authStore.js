import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import axios from 'axios'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(JSON.parse(localStorage.getItem('learnhub_user')) || null)
  const isLoggedIn = computed(() => !!user.value)

  async function login(email, password) {
    const res = await axios.get(`/api/users?email=${email}&password=${password}`)
    if (res.data.length === 0) {
      throw new Error('帳號或密碼錯誤')
    }
    user.value = res.data[0]
    localStorage.setItem('learnhub_user', JSON.stringify(user.value))
    return user.value
  }

  function logout() {
    user.value = null
    localStorage.removeItem('learnhub_user')
  }

  return { user, isLoggedIn, login, logout }
})
