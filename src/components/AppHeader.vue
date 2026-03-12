<template>
  <header class="header">
    <div class="header__inner container">

      <!-- 1. Bühler logo — links to product list -->
      <RouterLink to="/" class="header__logo" aria-label="Bühler — go to product list">
        <!-- Official Bühler wordmark in teal -->
        
        <img class="header__logo-svg" src="../assets/buhler-logo.svg"

      </RouterLink>

      <!-- 2. Live date & time (centred) -->
      <div class="header__clock" role="timer" aria-live="polite" aria-atomic="true">
        {{ formattedDateTime }}
      </div>

      <!-- 3. Cart — navigates to checkout -->
      <RouterLink to="/checkout" class="header__cart" :aria-label="`Cart, ${cartStore.itemCount} items`">
        <!-- Cart icon -->
        <svg class="header__cart-icon" width="20" height="20" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
        </svg>
        <span class="header__cart-text">Cart ({{ cartStore.itemCount }})</span>
      </RouterLink>

    </div>
    <!-- teal accent line at bottom — signature Bühler header style -->
    <div class="header__accent" aria-hidden="true"></div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useCartStore } from '@/store/cart'

const cartStore = useCartStore()
const formattedDateTime = ref('')

function formatDateTime() {
  const d = new Date()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day   = String(d.getDate()).padStart(2, '0')
  const year  = String(d.getFullYear()).slice(2)
  const time  = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  formattedDateTime.value = `${month}/${day}/${year}, ${time}`
}

let timer = null
onMounted(() => { formatDateTime(); timer = setInterval(formatDateTime, 1000) })
onUnmounted(() => clearInterval(timer))
</script>

<style scoped>
.header {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 100;
  height: var(--header-height);
  background: var(--white);
  box-shadow: 0 1px 4px rgba(0,0,0,0.10);
}

.header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: calc(var(--header-height) - 3px); /* leave room for accent */
}

/* Logo */
.header__logo {
  display: flex;
  align-items: center;
  flex-shrink: 0;
  transition: opacity 150ms;
}
.header__logo:hover { opacity: 0.8; }
.header__logo-svg { height: 30px; width: auto; }

/* Clock */
.header__clock {
  font-size: 14px;
  color: var(--buhler-teal);
  font-weight: 500;
  letter-spacing: 0.03em;
  font-variant-numeric: tabular-nums;
}

/* Cart */
.header__cart {
  display: flex;
  align-items: center;
  gap: 7px;
  color: var(--buhler-teal);
  font-size: 14px;
  font-weight: 500;
  padding: 6px 12px;
  border: 1.5px solid var(--buhler-teal);
  border-radius: var(--radius);
  transition: background var(--transition), color var(--transition);
}
.header__cart:hover {
  background: var(--buhler-teal-light);
}
.header__cart-icon { flex-shrink: 0; }

/* Teal bottom accent line (matches screenshot) */
.header__accent {
  height: 3px;
  background: var(--buhler-teal);
}

@media (max-width: 540px) {
  .header__clock { font-size: 12px; }
  .header__cart-text { display: none; }
}
</style>
