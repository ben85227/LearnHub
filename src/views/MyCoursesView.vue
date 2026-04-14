<template>
  <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
    <h1 class="text-3xl font-bold text-gray-800 mb-2">我的課程</h1>
    <p class="text-gray-400 mb-8">共 {{ myCourses.length }} 門課程</p>

    <div v-if="myCourses.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <RouterLink
        v-for="course in myCourses" :key="course.id"
        :to="`/learning/${course.id}`"
        class="bg-white rounded-[10px] border border-[#eee] p-4 flex items-center gap-4 hover:shadow-md transition-shadow"
      >
        <div
          class="w-16 h-16 rounded-lg flex items-center justify-center text-3xl flex-shrink-0"
          :style="{ backgroundColor: course.thumbnailBg || '#F0FDF4' }"
        >{{ course.thumbnail }}</div>
        <div class="flex-1 min-w-0">
          <p class="font-medium text-gray-800 text-sm line-clamp-2">{{ course.title }}</p>
          <p class="text-gray-400 text-xs mt-1">{{ course.teacher }}</p>
          <span
            class="inline-block mt-2 text-xs px-2 py-0.5 rounded-full text-white"
            style="background-color: #2563EB;"
          >開始學習 →</span>
        </div>
      </RouterLink>
    </div>

    <div v-else class="text-center py-20">
      <p class="text-5xl mb-4">📚</p>
      <p class="text-gray-500 mb-6">你還沒有購買任何課程</p>
      <RouterLink
        to="/courses"
        class="inline-block px-6 py-2 rounded-full text-white font-medium"
        style="background-color: #2563EB;"
      >探索課程</RouterLink>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { courses } from '@/data/courses.js'
import { users } from '@/data/users.js'
import { useAuthStore } from '@/stores/authStore'

const authStore = useAuthStore()

const myCourses = computed(() => {
  const userData = users.find(u => u.id === authStore.user?.id)
  if (!userData) return []
  return userData.myCourses.map(id => courses.find(c => c.id === id)).filter(Boolean)
})
</script>
