<template>
  <div>
    <!-- Hero -->
    <section class="py-20 px-4 text-center" style="background: linear-gradient(135deg, #2563EB 0%, #1d4ed8 100%);">
      <h1 class="text-4xl md:text-5xl font-bold text-white mb-4">
        學習，沒有邊界
      </h1>
      <p class="text-white/80 text-lg mb-8 max-w-xl mx-auto">
        超過 200 門精選課程，由業界頂尖講師親授，讓你在任何地方都能學習成長。
      </p>
      <RouterLink
        to="/courses"
        class="inline-block bg-white font-bold px-8 py-3 rounded-full transition-colors hover:bg-gray-100"
        style="color: #2563EB;"
      >探索所有課程</RouterLink>
    </section>

    <!-- Popular Courses -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div class="flex items-center justify-between mb-8">
        <h2 class="text-2xl font-bold text-gray-800">熱門課程</h2>
        <RouterLink to="/courses" class="text-sm font-medium hover:underline" style="color: #2563EB;">
          查看全部 →
        </RouterLink>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <CourseCard v-for="course in popularCourses" :key="course.id" :course="course" />
      </div>
    </section>

    <!-- Categories -->
    <section class="bg-white py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-2xl font-bold text-gray-800 mb-8 text-center">瀏覽課程類別</h2>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <RouterLink
            v-for="cat in categories" :key="cat.name"
            :to="`/courses?category=${cat.name}`"
            class="flex flex-col items-center gap-3 p-6 rounded-[10px] border border-[#eee] hover:border-[#2563EB] hover:shadow-sm transition-all cursor-pointer"
          >
            <span class="text-4xl">{{ cat.emoji }}</span>
            <span class="text-sm font-medium text-gray-700">{{ cat.name }}</span>
          </RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { courses } from '@/data/courses.js'
import CourseCard from '@/components/course/CourseCard.vue'

const popularCourses = computed(() => courses.filter(c => c.popular).slice(0, 4))

const categories = [
  { name: '前端開發', emoji: '💻' },
  { name: '後端開發', emoji: '⚙️' },
  { name: '資料科學', emoji: '📈' },
  { name: '設計', emoji: '🎨' },
  { name: '雲端運算', emoji: '☁️' },
  { name: '產品管理', emoji: '📊' },
  { name: '行銷', emoji: '📣' },
  { name: '商業', emoji: '💼' },
]
</script>
