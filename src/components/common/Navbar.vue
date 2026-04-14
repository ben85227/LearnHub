<template>
  <nav class="bg-white shadow-sm sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16 gap-4">

        <!-- Logo -->
        <RouterLink to="/" class="flex items-center gap-2 flex-shrink-0">
          <span
            class="w-9 h-9 rounded-lg flex items-center justify-center text-white font-bold text-lg"
            style="background-color: #2563EB;"
          >L</span>
          <span class="text-xl font-bold text-gray-800 hidden sm:block">LearnHub</span>
        </RouterLink>

        <!-- Search -->
        <div class="flex-1 max-w-xl">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="搜尋課程、講師..."
            class="w-full px-4 py-2 rounded-full border border-gray-200 text-sm outline-none transition-all duration-200 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
            @keyup.enter="handleSearch"
          />
        </div>

        <!-- Right Actions -->
        <div class="flex items-center gap-3 flex-shrink-0">

          <!-- Cart -->
          <RouterLink to="/cart" class="relative p-2 text-gray-600 hover:text-[#2563EB] transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span
              v-if="cartStore.itemCount > 0"
              class="absolute -top-1 -right-1 w-5 h-5 rounded-full text-white text-xs flex items-center justify-center font-bold"
              style="background-color: #FF6B2B;"
            >{{ cartStore.itemCount }}</span>
          </RouterLink>

          <!-- Logged out -->
          <template v-if="!authStore.isLoggedIn">
            <RouterLink
              to="/login"
              class="px-4 py-1.5 rounded-full border text-sm font-medium transition-colors hover:bg-[#2563EB] hover:text-white hover:border-[#2563EB]"
              style="border-color: #2563EB; color: #2563EB;"
            >登入</RouterLink>
          </template>

          <!-- Logged in -->
          <template v-else>
            <RouterLink
              to="/my-courses"
              class="text-sm font-medium hover:text-[#2563EB] transition-colors text-gray-700 hidden sm:block"
            >我的課程</RouterLink>
            <div class="flex items-center gap-2">
              <div
                class="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
                style="background-color: #2563EB;"
              >{{ authStore.user.name[0] }}</div>
              <button
                @click="handleLogout"
                class="text-xs text-gray-500 hover:text-red-500 transition-colors"
              >登出</button>
            </div>
          </template>

        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cartStore'
import { useAuthStore } from '@/stores/authStore'

const router = useRouter()
const cartStore = useCartStore()
const authStore = useAuthStore()
const searchQuery = ref('')

function handleSearch() {
  if (searchQuery.value.trim()) {
    router.push({ path: '/courses', query: { q: searchQuery.value.trim() } })
  }
}

function handleLogout() {
  authStore.logout()
  router.push('/')
}
</script>

<style lang="scss"></style>
