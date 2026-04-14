<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
    <h1 class="text-3xl font-bold text-gray-800 mb-2">所有課程</h1>
    <p class="text-gray-500 mb-8">共 {{ filteredCourses.length }} 門課程</p>

    <!-- Filters -->
    <div class="flex flex-wrap gap-2 mb-8">
      <button
        v-for="cat in ['全部', ...categories]" :key="cat"
        @click="activeCategory = cat"
        class="px-4 py-1.5 rounded-full text-sm font-medium border transition-all"
        :class="activeCategory === cat
          ? 'text-white border-transparent'
          : 'text-gray-600 border-gray-200 hover:border-[#1DB8A2] hover:text-[#1DB8A2]'"
        :style="activeCategory === cat ? 'background-color: #1DB8A2; border-color: #1DB8A2;' : ''"
      >{{ cat }}</button>
    </div>

    <!-- Grid -->
    <div v-if="loading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <div v-for="i in 8" :key="i" class="bg-white rounded-[10px] border border-[#eee] h-72 animate-pulse"></div>
    </div>

    <div v-else-if="filteredCourses.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <CourseCard v-for="course in filteredCourses" :key="course.id" :course="course" />
    </div>

    <div v-else class="text-center py-20 text-gray-400">
      <p class="text-5xl mb-4">🔍</p>
      <p class="text-lg">找不到相關課程</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'
import CourseCard from '@/components/course/CourseCard.vue'

const route = useRoute()
const allCourses = ref([])
const loading = ref(true)
const activeCategory = ref('全部')

const categories = ['前端開發', '後端開發', '資料科學', '設計', '雲端運算', '產品管理']

const filteredCourses = computed(() => {
  let list = allCourses.value
  if (activeCategory.value !== '全部') {
    list = list.filter(c => c.category === activeCategory.value)
  }
  if (route.query.q) {
    const q = route.query.q.toLowerCase()
    list = list.filter(c =>
      c.title.toLowerCase().includes(q) ||
      c.teacher.toLowerCase().includes(q)
    )
  }
  return list
})

watch(() => route.query.category, (val) => {
  if (val) activeCategory.value = val
})

onMounted(async () => {
  if (route.query.category) activeCategory.value = route.query.category
  try {
    const res = await axios.get('/api/courses')
    allCourses.value = res.data
  } finally {
    loading.value = false
  }
})
</script>
