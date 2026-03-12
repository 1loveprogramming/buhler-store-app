<template>
  <main class="page product-detail">
    <div class="container">

      <!-- Not found -->
      <div v-if="!product" class="product-detail__not-found">
        <p>Product not found.</p>
        <RouterLink to="/" class="btn-primary">← Back to Products</RouterLink>
      </div>

      <template v-else>
        <!-- Back link -->
        <RouterLink to="/" class="product-detail__back">
          ← Back to Products
        </RouterLink>

        <div class="product-detail__layout">
          <!-- Image -->
          <div class="product-detail__img-wrap">
            <img
              :src="product.imageUrl"
              :alt="product.name"
              class="product-detail__img"
              @error="onImgError"
            />
          </div>

          <!-- Info -->
          <div class="product-detail__info">
            <p class="product-detail__category">{{ sectionLabel }}</p>
            <h1 class="product-detail__name">{{ product.name }}</h1>
            <p class="product-detail__price">x{{ Number(product.price).toFixed(2) }}</p>

            <button
              class="product-detail__add-btn"
              :class="{ 'product-detail__add-btn--added': isInCart }"
              :aria-label="isInCart ? `${product.name} is in your cart` : `Add ${product.name} to cart`"
              @click="handleAdd"
            >
              <svg v-if="!isInCart" width="18" height="18" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
              </svg>
              <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              {{ isInCart ? 'Added to Cart' : 'Add to Cart' }}
            </button>

            <RouterLink v-if="isInCart" to="/checkout" class="product-detail__view-cart">
              View Cart →
            </RouterLink>
          </div>
        </div>
      </template>

    </div>
  </main>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useCartStore } from '@/store/cart'
import products from '@/assets/products.json'
import { categoryLabel } from '@/utils/categories'

const route = useRoute()
const cartStore = useCartStore()

const product = computed(() =>
  products.find((p) => p.id === route.params.productId) ?? null
)

const sectionLabel = computed(() =>
  product.value ? categoryLabel(product.value.category) : ''
)

const isInCart = computed(() =>
  product.value ? cartStore.isInCart(product.value.id) : false
)

function handleAdd() {
  if (product.value && !isInCart.value) {
    cartStore.addItem(product.value)
  }
}

function onImgError(e) {
  e.target.src = 'https://placehold.co/600x450/f2f2f2/999?text=No+Image'
}
</script>

<style scoped>
.product-detail__not-found {
  padding: 80px 0;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  color: var(--neutral-400);
}

.product-detail__back {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: var(--buhler-teal);
  margin-bottom: 28px;
  transition: opacity var(--transition);
}
.product-detail__back:hover { opacity: 0.7; }

.product-detail__layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 56px;
  align-items: start;
}

/* Image */
.product-detail__img-wrap {
  position: sticky;
  top: calc(var(--header-height) + 20px);
  background: var(--white);
  border: 1px solid var(--neutral-200);
  border-radius: var(--radius);
  overflow: hidden;
  aspect-ratio: 4 / 3;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}
.product-detail__img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

/* Info */
.product-detail__category {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--neutral-400);
  margin-bottom: 8px;
}

.product-detail__name {
  font-size: 28px;
  font-weight: 700;
  color: var(--buhler-teal);
  line-height: 1.2;
  margin-bottom: 12px;
}

.product-detail__price {
  font-size: 22px;
  font-weight: 600;
  color: var(--neutral-600);
  margin-bottom: 32px;
}

/* Add to cart button */
.product-detail__add-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 12px 28px;
  font-size: 14px;
  font-weight: 600;
  color: var(--white);
  background: var(--buhler-teal);
  border: 2px solid var(--buhler-teal);
  border-radius: var(--radius);
  transition: background var(--transition), transform var(--transition);
  margin-bottom: 16px;
}
.product-detail__add-btn:hover {
  background: var(--buhler-teal-dark);
  border-color: var(--buhler-teal-dark);
  transform: translateY(-1px);
}
.product-detail__add-btn--added {
  background: var(--neutral-600);
  border-color: var(--neutral-600);
}

.product-detail__view-cart {
  display: block;
  font-size: 13px;
  color: var(--buhler-teal);
  font-weight: 500;
  transition: opacity var(--transition);
}
.product-detail__view-cart:hover { opacity: 0.7; }

@media (max-width: 700px) {
  .product-detail__layout {
    grid-template-columns: 1fr;
    gap: 24px;
  }
  .product-detail__img-wrap { position: static; }
}
</style>
