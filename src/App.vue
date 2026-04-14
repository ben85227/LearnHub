<template>
  <div class="min-h-screen flex flex-col" style="background-color: #F5F4F0;">
    <Navbar />
    <main class="flex-1">
      <RouterView />
    </main>
    <Footer />
  </div>
</template>

<script setup>
import Navbar from '@/components/common/Navbar.vue'
import Footer from '@/components/common/Footer.vue'
</script>

<style lang="scss"></style>
