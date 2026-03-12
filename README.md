# Bühler Online Store

A Vue 3 single-page application for Bühler customers to explore the latest products and place orders online.

## Tech Stack

| Tool | Version | Purpose |
|---|---|---|
| **Vue 3** | ^3.4 | UI framework (Composition API + `<script setup>`) |
| **Vite** | ^5.1 | Dev server & bundler |
| **Vue Router 4** | ^4.2 | Client-side routing |
| **Pinia** | ^2.1 | Global cart state |

---

## Getting Started

### Requirements

- **Node.js ≥ 18.0.0** ([download](https://nodejs.org/))
- npm ≥ 9 (bundled with Node 18)

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
# → http://localhost:5173
```

### Build for production

```bash
npm run build        # outputs to dist/
npm run preview      # preview the production build locally
```

---

## Project Structure

```
src/
├── assets/
│   └── products.json         # Product data (flat array, category-keyed)
├── components/
│   ├── AppHeader.vue         # Fixed header: logo · clock · cart
│   └── ProductCard.vue       # Reusable product card with cart toggle
├── router/
│   └── index.js              # Route definitions
├── store/
│   └── cart.js               # Pinia cart store
├── styles/
│   └── global.css            # Design tokens & resets
├── utils/
│   └── categories.js         # Category key → label mapping & grouping
├── views/
│   ├── ProductList.vue       # /          — section-wise product grid
│   ├── ProductDetail.vue     # /products/:productId
│   └── Checkout.vue          # /checkout  — cart table + order summary
├── App.vue
└── main.js
```

---

## Features

### Core Requirements
- ✅ **Header** — clickable Bühler logo (→ product list), live ticking clock, `Cart (n)` button (→ checkout)
- ✅ **Product List** — products from `products.json` grouped into sections by `category`; each card shows image, name, price, Add to Cart
- ✅ **Product Detail** — URL `/products/:productId`; image, name, type, price, Add to Cart; back link
- ✅ **Checkout** — table with product image, name, type, price, remove button; Total sum; sticky order summary

### Enhancements
- **Category utility** (`utils/categories.js`) — single source of truth mapping raw keys (`machine_roller`) to display labels (`Rollers`); controls section display order; decoupled from views
- **Reactive cart** — Pinia store keeps header badge, product cards ("Added ✓"), and checkout in sync with zero prop-drilling
- **Duplicate prevention** — `isInCart` guard in store; Add to Cart becomes a checkmark across all views
- **Image error fallback** — `@error` handler on every `<img>` shows a placeholder for broken Bühler DAM URLs
- **Animated transitions** — page crossfade, cart-row slide-out on remove
- **Accessible markup** — semantic elements, `aria-label` on all interactive controls, `role="timer"` + `aria-live` on clock
- **Responsive layouts** — product grid, detail page, checkout table all adapt to mobile viewports

---

## Product Data

Products are loaded from `src/assets/products.json` — a flat array using the structure:

```json
{
  "id": "21",
  "name": "Roller MDDK",
  "category": "machine_roller",
  "price": 9,
  "imageUrl": "https://..."
}
```

To add a new category, add an entry to `CATEGORY_META` in `src/utils/categories.js`.

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Preview production build |
| `npm run lint` | Lint & auto-fix with ESLint |
