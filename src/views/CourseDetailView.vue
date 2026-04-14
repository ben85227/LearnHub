<template>
  <div v-if="!course" class="flex items-center justify-center min-h-96">
    <p class="text-gray-400">課程不存在</p>
  </div>

  <div v-else class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">

      <!-- Left: Detail -->
      <div class="lg:col-span-2">
        <!-- Category + Title -->
        <span
          class="inline-block text-xs font-medium px-2 py-0.5 rounded-full mb-3"
          style="background-color: #EFF6FF; color: #2563EB;"
        >{{ course.category }}</span>
        <h1 class="text-3xl font-bold text-gray-800 mb-3">{{ course.title }}</h1>
        <p class="text-gray-500 mb-4">講師：<span class="font-medium text-gray-700">{{ course.teacher }}</span></p>

        <!-- Stats -->
        <div class="flex flex-wrap gap-4 text-sm text-gray-600 mb-6">
          <span>⭐ {{ course.rating }} ({{ course.reviewCount.toLocaleString() }} 則評論)</span>
          <span>👥 {{ course.studentCount.toLocaleString() }} 名學生</span>
          <span>⏱️ {{ course.duration }}</span>
        </div>

        <!-- Description -->
        <div class="bg-white rounded-[10px] border border-[#eee] p-6 mb-6">
          <h2 class="text-lg font-bold text-gray-800 mb-3">課程介紹</h2>
          <p class="text-gray-600 leading-relaxed">{{ course.description }}</p>
        </div>

        <!-- Chapters -->
        <div class="bg-white rounded-[10px] border border-[#eee] p-6">
          <h2 class="text-lg font-bold text-gray-800 mb-4">課程章節</h2>
          <ul class="space-y-3">
            <li
              v-for="ch in course.chapters" :key="ch.id"
              class="flex items-center justify-between py-2 border-b border-gray-50 last:border-0"
            >
              <div class="flex items-center gap-3">
                <span class="text-[#2563EB]">{{ ch.free ? '▶' : '🔒' }}</span>
                <span class="text-sm text-gray-700">{{ ch.title }}</span>
                <span v-if="ch.free" class="text-xs px-1.5 py-0.5 rounded" style="background-color: #EFF6FF; color: #2563EB;">免費試看</span>
              </div>
              <span class="text-xs text-gray-400">{{ ch.duration }}</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- Right: Purchase Card -->
      <div class="lg:col-span-1">
        <div class="bg-white rounded-[10px] border border-[#eee] p-6 sticky top-20">
          <!-- Thumbnail -->
          <div
            class="h-44 rounded-lg flex items-center justify-center text-7xl mb-5"
            :style="{ backgroundColor: course.thumbnailBg || '#F0FDF4' }"
          >{{ course.thumbnail }}</div>

          <!-- Price -->
          <div class="flex items-baseline gap-2 mb-1">
            <span class="text-3xl font-bold" style="color: #E8450A;">NT$ {{ course.price.toLocaleString() }}</span>
          </div>
          <p class="text-gray-400 text-sm line-through mb-4">NT$ {{ course.originalPrice.toLocaleString() }}</p>
          <p class="text-[#FF6B2B] text-sm font-medium mb-5">
            限時優惠 {{ discountPercent }}% OFF
          </p>

          <!-- Action buttons -->
          <button
            @click="handleAddToCart"
            class="w-full py-3 rounded-full font-bold text-white mb-3 transition-opacity hover:opacity-90"
            style="background-color: #2563EB;"
          >
            {{ inCart ? '✓ 已加入購物車' : '加入購物車' }}
          </button>
          <RouterLink
            to="/cart"
            class="block w-full py-3 rounded-full font-bold text-center border transition-colors hover:bg-gray-50"
            style="border-color: #2563EB; color: #2563EB;"
          >直接購買</RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { courses } from '@/data/courses.js'
import { useCartStore } from '@/stores/cartStore'

const route = useRoute()
const cartStore = useCartStore()

const course = computed(() => courses.find(c => c.id == route.params.id))
const inCart = computed(() => cartStore.items.some(i => i.id === course.value?.id))
const discountPercent = computed(() => {
  if (!course.value) return 0
  return Math.round((1 - course.value.price / course.value.originalPrice) * 100)
})

function handleAddToCart() {
  if (course.value && !inCart.value) {
    cartStore.addItem(course.value)
  }
}
</script>
