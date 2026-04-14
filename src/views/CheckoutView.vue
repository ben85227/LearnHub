<template>
  <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
    <h1 class="text-3xl font-bold text-gray-800 mb-8">結帳</h1>

    <div v-if="!orderDone" class="space-y-6">
      <!-- Order list -->
      <div class="bg-white rounded-[10px] border border-[#eee] p-6">
        <h2 class="font-bold text-gray-800 mb-4">購買內容</h2>
        <ul class="space-y-3">
          <li v-for="item in cartStore.items" :key="item.id" class="flex justify-between text-sm">
            <span class="text-gray-700">{{ item.title }}</span>
            <span class="font-medium" style="color: #E8450A;">NT$ {{ item.price.toLocaleString() }}</span>
          </li>
        </ul>
        <div class="border-t border-gray-100 mt-4 pt-4 flex justify-between font-bold text-gray-800">
          <span>總計</span>
          <span style="color: #E8450A;">NT$ {{ cartStore.totalPrice.toLocaleString() }}</span>
        </div>
      </div>

      <!-- Payment (mock) -->
      <div class="bg-white rounded-[10px] border border-[#eee] p-6">
        <h2 class="font-bold text-gray-800 mb-4">付款方式</h2>
        <div class="space-y-3">
          <label class="flex items-center gap-3 cursor-pointer">
            <input type="radio" v-model="payment" value="credit" class="accent-[#2563EB]" />
            <span class="text-sm text-gray-700">信用卡付款</span>
          </label>
          <label class="flex items-center gap-3 cursor-pointer">
            <input type="radio" v-model="payment" value="atm" class="accent-[#2563EB]" />
            <span class="text-sm text-gray-700">ATM 轉帳</span>
          </label>
        </div>
      </div>

      <button
        @click="placeOrder"
        class="w-full py-3 rounded-full text-white font-bold text-lg transition-opacity hover:opacity-90"
        style="background-color: #2563EB;"
      >確認付款</button>
    </div>

    <!-- Success state -->
    <div v-else class="text-center py-20">
      <p class="text-6xl mb-4">🎉</p>
      <h2 class="text-2xl font-bold text-gray-800 mb-2">購買成功！</h2>
      <p class="text-gray-500 mb-8">趕快去開始學習吧</p>
      <RouterLink
        to="/my-courses"
        class="inline-block px-8 py-3 rounded-full text-white font-bold transition-opacity hover:opacity-90"
        style="background-color: #2563EB;"
      >前往我的課程</RouterLink>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useCartStore } from '@/stores/cartStore'

const cartStore = useCartStore()
const payment = ref('credit')
const orderDone = ref(false)

function placeOrder() {
  cartStore.clearCart()
  orderDone.value = true
}
</script>
