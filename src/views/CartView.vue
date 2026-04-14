<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
    <h1 class="text-3xl font-bold text-gray-800 mb-8">購物車</h1>

    <div v-if="cartStore.items.length === 0" class="text-center py-20">
      <p class="text-6xl mb-4">🛒</p>
      <p class="text-gray-500 mb-6">購物車是空的</p>
      <RouterLink
        to="/courses"
        class="inline-block px-6 py-2 rounded-full text-white font-medium"
        style="background-color: #1DB8A2;"
      >去逛課程</RouterLink>
    </div>

    <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Items -->
      <div class="lg:col-span-2 space-y-4">
        <div
          v-for="item in cartStore.items" :key="item.id"
          class="bg-white rounded-[10px] border border-[#eee] p-4 flex items-center gap-4"
        >
          <div
            class="w-16 h-16 rounded-lg flex items-center justify-center text-3xl flex-shrink-0"
            :style="{ backgroundColor: item.thumbnailBg || '#F0FDF4' }"
          >{{ item.thumbnail }}</div>
          <div class="flex-1 min-w-0">
            <p class="font-medium text-gray-800 text-sm line-clamp-2">{{ item.title }}</p>
            <p class="text-gray-400 text-xs mt-1">{{ item.teacher }}</p>
          </div>
          <div class="flex-shrink-0 text-right">
            <p class="font-bold text-base" style="color: #E8450A;">NT$ {{ item.price.toLocaleString() }}</p>
            <button
              @click="cartStore.removeItem(item.id)"
              class="text-xs text-gray-400 hover:text-red-500 transition-colors mt-1"
            >移除</button>
          </div>
        </div>
      </div>

      <!-- Summary -->
      <div class="lg:col-span-1">
        <div class="bg-white rounded-[10px] border border-[#eee] p-6 sticky top-20">
          <h2 class="font-bold text-gray-800 text-lg mb-4">訂單摘要</h2>
          <div class="flex justify-between text-sm text-gray-600 mb-2">
            <span>共 {{ cartStore.itemCount }} 門課程</span>
          </div>
          <div class="flex justify-between font-bold text-gray-800 text-xl border-t border-gray-100 pt-4 mt-4 mb-6">
            <span>合計</span>
            <span style="color: #E8450A;">NT$ {{ cartStore.totalPrice.toLocaleString() }}</span>
          </div>
          <RouterLink
            to="/checkout"
            class="block w-full py-3 rounded-full text-white font-bold text-center transition-opacity hover:opacity-90"
            style="background-color: #1DB8A2;"
          >前往結帳</RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from '@/stores/cartStore'
const cartStore = useCartStore()
</script>
