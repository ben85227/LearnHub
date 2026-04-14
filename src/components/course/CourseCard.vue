<template>
  <RouterLink
    :to="`/courses/${course.id}`"
    class="block bg-white rounded-[10px] border border-[#eee] overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-200 cursor-pointer"
  >
    <!-- Thumbnail -->
    <div
      class="h-40 flex items-center justify-center text-6xl relative"
      :style="{ backgroundColor: course.thumbnailBg || '#F0FDF4' }"
    >
      <span>{{ course.thumbnail }}</span>
      <!-- Popular badge -->
      <span
        v-if="course.popular"
        class="absolute top-3 left-3 text-white text-xs font-bold px-2 py-0.5 rounded-full"
        style="background-color: #FF6B2B;"
      >熱門</span>
    </div>

    <!-- Content -->
    <div class="p-4">
      <!-- Category tag -->
      <span
        class="inline-block text-xs font-medium px-2 py-0.5 rounded-full mb-2"
        style="background-color: #EFF6FF; color: #2563EB;"
      >{{ course.category }}</span>

      <!-- Title -->
      <h3 class="text-gray-800 font-semibold text-sm leading-snug mb-1 line-clamp-2 min-h-[2.5rem]">
        {{ course.title }}
      </h3>

      <!-- Teacher -->
      <p class="text-gray-400 text-xs mb-2">{{ course.teacher }}</p>

      <!-- Rating -->
      <div class="flex items-center gap-1 mb-3">
        <span class="text-yellow-400 text-sm font-bold">{{ course.rating }}</span>
        <div class="flex">
          <span v-for="i in 5" :key="i" class="text-xs" :class="i <= Math.round(course.rating) ? 'text-yellow-400' : 'text-gray-200'">★</span>
        </div>
        <span class="text-gray-400 text-xs">({{ course.reviewCount.toLocaleString() }})</span>
      </div>

      <!-- Price -->
      <div class="flex items-baseline gap-2">
        <span class="text-lg font-bold" style="color: #E8450A;">
          NT$ {{ course.price.toLocaleString() }}
        </span>
        <span class="text-gray-400 text-xs line-through">
          NT$ {{ course.originalPrice.toLocaleString() }}
        </span>
      </div>
    </div>
  </RouterLink>
</template>

<script setup>
defineProps({
  course: {
    type: Object,
    required: true
  }
})
</script>

<style lang="scss"></style>
