<template>
  <article class="card" @click="navigate">
    <!-- Product image -->
    <div class="card__img-wrap">
      <img
        :src="product.imageUrl"
        :alt="product.name"
        class="card__img"
        loading="lazy"
        @error="onImgError"
      />
    </div>

    <!-- Info row -->
    <div class="card__body">
      <RouterLink :to="`/products/${product.id}`" class="card__name" @click.stop>
        {{ product.name }}
      </RouterLink>

      <div class="card__footer">
        <span class="card__price">x{{ formatPrice(product.price) }}</span>

        <button
          class="card__cart-btn"
          :class="{ 'card__cart-btn--added': isInCart }"
          :aria-label="isInCart ? `${product.name} added to cart` : `Add ${product.name} to cart`"
          :title="isInCart ? 'In cart' : 'Add to cart'"
          @click.stop="handleAdd"
        >
          <!-- Cart icon -->
          <svg v-if="!isInCart" width="18" height="18" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
          </svg>
          <!-- Checkmark when added -->
          <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </button>
      </div>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/store/cart'

const props = defineProps({
  product: { type: Object, required: true },
})

const router = useRouter()
const cartStore = useCartStore()
const isInCart = computed(() => cartStore.isInCart(props.product.id))

function navigate() {
  router.push(`/products/${props.product.id}`)
}

function handleAdd() {
  if (!isInCart.value) cartStore.addItem(props.product)
}

function onImgError(e) {
  e.target.src = 'https://placehold.co/400x300/f2f2f2/999?text=No+Image'
}

function formatPrice(price) {
  return Number(price).toFixed(2)
}
</script>

<style scoped>
.card {
  background: var(--white);
  border: 1px solid var(--neutral-200);
  border-radius: var(--radius);
  overflow: hidden;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  transition: box-shadow var(--transition), transform var(--transition);
}
.card:hover {
  box-shadow: var(--shadow-hover);
  transform: translateY(-2px);
}

/* Image */
.card__img-wrap {
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: var(--neutral-50);
  display: flex;
  align-items: center;
  justify-content: center;
}
.card__img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  padding: 12px;
  transition: transform 240ms ease;
}
.card:hover .card__img { transform: scale(1.04); }

/* Body */
.card__body {
  padding: 12px 14px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.card__name {
  font-size: 14px;
  font-weight: 600;
  color: var(--buhler-teal);
  line-height: 1.3;
  transition: color var(--transition);
}
.card__name:hover { color: var(--buhler-teal-dark); }

.card__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.card__price {
  font-size: 14px;
  font-weight: 500;
  color: var(--neutral-600);
}

/* Cart icon button */
.card__cart-btn {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--buhler-teal);
  border: 1.5px solid var(--buhler-teal);
  background: transparent;
  transition: background var(--transition), color var(--transition);
  flex-shrink: 0;
}
.card__cart-btn:hover {
  background: var(--buhler-teal);
  color: var(--white);
}
.card__cart-btn--added {
  background: var(--buhler-teal);
  color: var(--white);
}
</style>
