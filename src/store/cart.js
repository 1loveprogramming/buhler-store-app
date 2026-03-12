import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

/**
 * Cart store — manages cart items across the application.
 */
export const useCartStore = defineStore('cart', () => {
  /** @type {import('vue').Ref<Object[]>} */
  const items = ref([])

  /** Count of unique products in cart */
  const itemCount = computed(() => items.value.length)

  /** Sum of all item prices */
  const total = computed(() =>
    items.value.reduce((sum, item) => sum + item.price, 0)
  )

  /**
   * Add a product to cart (prevents duplicates).
   * @param {Object} product
   */
  function addItem(product) {
    if (!items.value.some((i) => i.id === product.id)) {
      items.value.push({ ...product })
    }
  }

  /**
   * Returns true if product is already in cart.
   * @param {string} id
   */
  function isInCart(id) {
    return items.value.some((i) => i.id === id)
  }

  /**
   * Remove a product from cart by id.
   * @param {string} id
   */
  function removeItem(id) {
    items.value = items.value.filter((i) => i.id !== id)
  }

  return { items, itemCount, total, addItem, isInCart, removeItem }
})
