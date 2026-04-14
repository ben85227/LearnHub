<template>
  <div v-if="!course" class="flex items-center justify-center min-h-96">
    <p class="text-gray-400">課程不存在</p>
  </div>

  <div v-else class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <!-- Header -->
    <div class="flex items-center gap-3 mb-6">
      <RouterLink to="/my-courses" class="text-sm hover:text-[#2563EB] transition-colors text-gray-500">← 我的課程</RouterLink>
      <span class="text-gray-300">/</span>
      <span class="text-sm text-gray-700 font-medium">{{ course.title }}</span>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Video area -->
      <div class="lg:col-span-2">
        <div
          class="w-full aspect-video rounded-[10px] flex flex-col items-center justify-center text-7xl mb-4"
          :style="{ backgroundColor: course.thumbnailBg || '#F0FDF4' }"
        >
          <span>{{ course.thumbnail }}</span>
          <span class="text-base font-medium text-gray-600 mt-3">{{ activeChapter?.title }}</span>
        </div>
        <div class="bg-white rounded-[10px] border border-[#eee] p-5">
          <h1 class="text-xl font-bold text-gray-800 mb-1">{{ course.title }}</h1>
          <p class="text-gray-400 text-sm">{{ course.teacher }}</p>
        </div>
      </div>

      <!-- Chapter list -->
      <div class="lg:col-span-1">
        <div class="bg-white rounded-[10px] border border-[#eee] p-4">
          <h2 class="font-bold text-gray-800 mb-4">課程章節</h2>
          <ul class="space-y-1">
            <li
              v-for="ch in course.chapters" :key="ch.id"
              @click="activeChapter = ch"
              class="flex items-center gap-3 p-2.5 rounded-lg cursor-pointer transition-colors"
              :class="activeChapter?.id === ch.id ? 'bg-[#EFF6FF]' : 'hover:bg-gray-50'"
            >
              <span :style="activeChapter?.id === ch.id ? 'color: #2563EB;' : 'color: #9CA3AF;'">▶</span>
              <span class="text-sm text-gray-700 flex-1">{{ ch.title }}</span>
              <span class="text-xs text-gray-400 flex-shrink-0">{{ ch.duration }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { courses } from '@/data/courses.js'

const route = useRoute()
const course = computed(() => courses.find(c => c.id == route.params.id))
const activeChapter = ref(null)

// 初始化選中第一章
import { watchEffect } from 'vue'
watchEffect(() => {
  if (course.value && !activeChapter.value) {
    activeChapter.value = course.value.chapters[0]
  }
})
</script>
