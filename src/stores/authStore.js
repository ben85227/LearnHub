import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { users } from '@/data/users.js'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(JSON.parse(localStorage.getItem('learnhub_user')) || null)
  const isLoggedIn = computed(() => !!user.value)

  function login(email, password) {
    const found = users.find(u => u.email === email && u.password === password)
    if (!found) {
      throw new Error('帳號或密碼錯誤')
    }
    user.value = found
    localStorage.setItem('learnhub_user', JSON.stringify(found))
    return found
  }

  function logout() {
    user.value = null
    localStorage.removeItem('learnhub_user')
  }

  return { user, isLoggedIn, login, logout }
})
