<template>
  <div class="min-h-[80vh] flex items-center justify-center px-4">
    <div class="bg-white rounded-[10px] border border-[#eee] p-8 w-full max-w-md shadow-sm">
      <!-- Logo -->
      <div class="text-center mb-8">
        <div
          class="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-2xl mx-auto mb-3"
          style="background-color: #2563EB;"
        >L</div>
        <h1 class="text-2xl font-bold text-gray-800">登入 LearnHub</h1>
        <p class="text-gray-400 text-sm mt-1">繼續你的學習之旅</p>
      </div>

      <!-- Form -->
      <form @submit.prevent="handleLogin" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
            v-model="email"
            type="email"
            placeholder="test@learnhub.com"
            required
            class="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 transition-all"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">密碼</label>
          <input
            v-model="password"
            type="password"
            placeholder="test1234"
            required
            class="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 transition-all"
          />
        </div>

        <!-- Error -->
        <p v-if="error" class="text-red-500 text-sm text-center">{{ error }}</p>

        <button
          type="submit"
          :disabled="loading"
          class="w-full py-3 rounded-full text-white font-bold transition-opacity hover:opacity-90 disabled:opacity-60"
          style="background-color: #2563EB;"
        >
          {{ loading ? '登入中...' : '登入' }}
        </button>
      </form>

      <p class="text-center text-xs text-gray-400 mt-6">
        測試帳號：test@learnhub.com ／ test1234
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

async function handleLogin() {
  error.value = ''
  loading.value = true
  try {
    await authStore.login(email.value, password.value)
    const redirect = route.query.redirect || '/'
    router.push(redirect)
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}
</script>
