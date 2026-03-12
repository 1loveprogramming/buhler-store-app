<template>
  <main class="page checkout">
    <div class="container">

      <div class="checkout__header">
        <RouterLink to="/" class="checkout__back">← Continue Shopping</RouterLink>
        <h1 class="checkout__title">
          Checkout
          <span class="checkout__count" v-if="cartStore.itemCount">
            — {{ cartStore.itemCount }} {{ cartStore.itemCount === 1 ? 'item' : 'items' }}
          </span>
        </h1>
      </div>

      <!-- Empty state -->
      <div v-if="cartStore.itemCount === 0" class="checkout__empty">
        <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          stroke-width="1" stroke-linecap="round" stroke-linejoin="round"
          style="color:var(--neutral-300)" aria-hidden="true">
          <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
        </svg>
        <p class="checkout__empty-title">Your cart is empty</p>
        <RouterLink to="/" class="checkout__browse-btn">Browse Products</RouterLink>
      </div>

      <!-- Cart table + summary -->
      <div v-else class="checkout__layout">

        <!-- Item rows -->
        <div class="checkout__table">
          <!-- Table header -->
          <div class="cart-table-header">
            <span>Product</span>
            <span>Name</span>
            <span>Type</span>
            <span class="align-right">Price</span>
            <span></span>
          </div>

          <TransitionGroup name="row" tag="div" class="cart-table-body">
            <div v-for="item in cartStore.items" :key="item.id" class="cart-row">
              <!-- Image -->
              <div class="cart-row__img-wrap">
                <img :src="item.imageUrl" :alt="item.name" class="cart-row__img" @error="onImgError" />
              </div>

              <!-- Name -->
              <RouterLink :to="`/products/${item.id}`" class="cart-row__name">
                {{ item.name }}
              </RouterLink>

              <!-- Type -->
              <span class="cart-row__type">{{ categoryLabel(item.category) }}</span>

              <!-- Price -->
              <span class="cart-row__price align-right">x{{ Number(item.price).toFixed(2) }}</span>

              <!-- Remove -->
              <button
                class="cart-row__remove"
                :aria-label="`Remove ${item.name} from cart`"
                @click="cartStore.removeItem(item.id)"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="3 6 5 6 21 6"/>
                  <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                  <path d="M10 11v6"/><path d="M14 11v6"/>
                  <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
                </svg>
              </button>
            </div>
          </TransitionGroup>
        </div>

        <!-- Order summary -->
        <aside class="checkout__summary">
          <h2 class="checkout__summary-title">Order Summary</h2>

          <div class="summary-lines">
            <div v-for="item in cartStore.items" :key="item.id" class="summary-line">
              <span class="summary-line__name">{{ item.name }}</span>
              <span class="summary-line__price">x{{ Number(item.price).toFixed(2) }}</span>
            </div>
          </div>

          <div class="summary-total">
            <span>Total</span>
            <span class="summary-total__val">x{{ cartStore.total.toFixed(2) }}</span>
          </div>

          <button class="checkout__place-btn">
            Place Order
          </button>
        </aside>
      </div>

    </div>
  </main>
</template>

<script setup>
import { useCartStore } from '@/store/cart'
import { categoryLabel } from '@/utils/categories'

const cartStore = useCartStore()

function onImgError(e) {
  e.target.src = 'https://placehold.co/80x60/f2f2f2/999?text=N/A'
}
</script>

<style scoped>
/* Header */
.checkout__header { margin-bottom: 28px; }
.checkout__back {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  color: var(--buhler-teal);
  margin-bottom: 10px;
  transition: opacity var(--transition);
}
.checkout__back:hover { opacity: 0.7; }
.checkout__title {
  font-size: 24px;
  font-weight: 700;
  color: var(--neutral-900);
}
.checkout__count { font-weight: 400; color: var(--neutral-400); }

/* Empty */
.checkout__empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 80px 0;
  text-align: center;
}
.checkout__empty-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--neutral-400);
}
.checkout__browse-btn {
  padding: 10px 24px;
  background: var(--buhler-teal);
  color: var(--white);
  border-radius: var(--radius);
  font-size: 14px;
  font-weight: 600;
  transition: background var(--transition);
}
.checkout__browse-btn:hover { background: var(--buhler-teal-dark); }

/* Layout */
.checkout__layout {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 32px;
  align-items: start;
}

/* Table */
.cart-table-header {
  display: grid;
  grid-template-columns: 80px 1fr 140px 100px 40px;
  gap: 16px;
  padding: 10px 16px;
  background: var(--neutral-100);
  border: 1px solid var(--neutral-200);
  border-radius: var(--radius) var(--radius) 0 0;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--neutral-400);
}

.cart-table-body {
  border: 1px solid var(--neutral-200);
  border-top: none;
  border-radius: 0 0 var(--radius) var(--radius);
  overflow: hidden;
}

.cart-row {
  display: grid;
  grid-template-columns: 80px 1fr 140px 100px 40px;
  gap: 16px;
  align-items: center;
  padding: 14px 16px;
  background: var(--white);
  border-bottom: 1px solid var(--neutral-200);
  transition: background var(--transition);
}
.cart-row:last-child { border-bottom: none; }
.cart-row:hover { background: var(--neutral-50); }

.cart-row__img-wrap {
  width: 80px;
  height: 60px;
  background: var(--neutral-50);
  border-radius: 2px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}
.cart-row__img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  padding: 4px;
}

.cart-row__name {
  font-size: 14px;
  font-weight: 600;
  color: var(--buhler-teal);
  line-height: 1.3;
  transition: color var(--transition);
}
.cart-row__name:hover { color: var(--buhler-teal-dark); }

.cart-row__type {
  font-size: 13px;
  color: var(--neutral-600);
}

.cart-row__price {
  font-size: 14px;
  font-weight: 600;
  color: var(--neutral-800);
}

.align-right { text-align: right; }

.cart-row__remove {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  color: var(--neutral-400);
  transition: color var(--transition), background var(--transition);
}
.cart-row__remove:hover {
  color: #e53e3e;
  background: #fff5f5;
}

/* Summary */
.checkout__summary {
  position: sticky;
  top: calc(var(--header-height) + 20px);
  background: var(--white);
  border: 1px solid var(--neutral-200);
  border-radius: var(--radius);
  padding: 24px;
}
.checkout__summary-title {
  font-size: 16px;
  font-weight: 700;
  color: var(--neutral-900);
  margin-bottom: 18px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--neutral-200);
}

.summary-lines {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 18px;
}
.summary-line {
  display: flex;
  justify-content: space-between;
  gap: 12px;
}
.summary-line__name {
  font-size: 13px;
  color: var(--neutral-600);
  flex: 1;
  line-height: 1.4;
}
.summary-line__price {
  font-size: 13px;
  font-weight: 600;
  color: var(--neutral-800);
  white-space: nowrap;
}

.summary-total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 0;
  border-top: 2px solid var(--neutral-900);
  margin-bottom: 20px;
  font-size: 14px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
.summary-total__val {
  font-size: 20px;
  color: var(--buhler-teal);
}

.checkout__place-btn {
  width: 100%;
  padding: 12px;
  background: var(--buhler-teal);
  color: var(--white);
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  border-radius: var(--radius);
  transition: background var(--transition), transform var(--transition);
}
.checkout__place-btn:hover {
  background: var(--buhler-teal-dark);
  transform: translateY(-1px);
}

/* Row remove animation */
.row-leave-active {
  transition: opacity 240ms ease, transform 240ms ease, max-height 240ms ease;
  overflow: hidden;
}
.row-leave-to {
  opacity: 0;
  transform: translateX(20px);
  max-height: 0;
  padding-top: 0;
  padding-bottom: 0;
}

@media (max-width: 860px) {
  .checkout__layout { grid-template-columns: 1fr; }
  .checkout__summary { position: static; }
  .cart-table-header,
  .cart-row {
    grid-template-columns: 64px 1fr 80px 36px;
  }
  .cart-row__type,
  .cart-table-header span:nth-child(3) { display: none; }
}
</style>
