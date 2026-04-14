<template>
  <footer class="bg-gray-800 text-gray-300 mt-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <!-- Brand -->
        <div>
          <div class="flex items-center gap-2 mb-3">
            <span
              class="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold"
              style="background-color: #2563EB;"
            >L</span>
            <span class="text-white font-bold text-lg">LearnHub</span>
          </div>
          <p class="text-sm text-gray-400 leading-relaxed">
            打造最好的線上學習體驗，讓每個人都能不受限地成長。
          </p>
        </div>
        <!-- Links -->
        <div>
          <h4 class="text-white font-semibold mb-3">快速連結</h4>
          <ul class="space-y-2 text-sm">
            <li><RouterLink to="/courses" class="hover:text-[#2563EB] transition-colors">所有課程</RouterLink></li>
            <li><RouterLink to="/my-courses" class="hover:text-[#2563EB] transition-colors">我的課程</RouterLink></li>
            <li><RouterLink to="/cart" class="hover:text-[#2563EB] transition-colors">購物車</RouterLink></li>
          </ul>
        </div>
        <!-- Support -->
        <div>
          <h4 class="text-white font-semibold mb-3">支援</h4>
          <ul class="space-y-2 text-sm">
            <li><span class="hover:text-[#2563EB] transition-colors cursor-pointer">常見問題</span></li>
            <li><span class="hover:text-[#2563EB] transition-colors cursor-pointer">聯絡我們</span></li>
            <li><span class="hover:text-[#2563EB] transition-colors cursor-pointer">隱私政策</span></li>
          </ul>
        </div>
      </div>
      <div class="border-t border-gray-700 mt-8 pt-6 text-center text-xs text-gray-500">
        © 2026 LearnHub. All rights reserved.
      </div>
    </div>
  </footer>
</template>
