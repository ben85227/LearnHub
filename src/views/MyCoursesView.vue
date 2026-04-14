<template>
  <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
    <h1 class="text-3xl font-bold text-gray-800 mb-2">我的課程</h1>
    <p class="text-gray-400 mb-8">共 {{ myCourses.length }} 門課程</p>

    <div v-if="loading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="i in 3" :key="i" class="bg-white rounded-[10px] border border-[#eee] h-32 animate-pulse"></div>
    </div>

    <div v-else-if="myCourses.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
            style="background-color: #1DB8A2;"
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
        style="background-color: #1DB8A2;"
      >探索課程</RouterLink>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { useAuthStore } from '@/stores/authStore'

const authStore = useAuthStore()
const myCourses = ref([])
const loading = ref(true)

onMounted(async () => {
  try {
    const userRes = await axios.get(`/api/users/${authStore.user.id}`)
    const ids = userRes.data.myCourses
    const coursesRes = await Promise.all(ids.map(id => axios.get(`/api/courses/${id}`)))
    myCourses.value = coursesRes.map(r => r.data)
  } finally {
    loading.value = false
  }
})
</script>
