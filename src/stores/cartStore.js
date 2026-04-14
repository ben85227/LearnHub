import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const items = ref(JSON.parse(localStorage.getItem('learnhub_cart')) || [])

  const totalPrice = computed(() =>
    items.value.reduce((sum, item) => sum + item.price, 0)
  )

  const itemCount = computed(() => items.value.length)

  function saveToStorage() {
    localStorage.setItem('learnhub_cart', JSON.stringify(items.value))
  }

  function addItem(course) {
    const exists = items.value.find(item => item.id === course.id)
    if (!exists) {
      items.value.push(course)
      saveToStorage()
    }
  }

  function removeItem(courseId) {
    items.value = items.value.filter(item => item.id !== courseId)
    saveToStorage()
  }

  function clearCart() {
    items.value = []
    saveToStorage()
  }

  return { items, totalPrice, itemCount, addItem, removeItem, clearCart }
})
