<template>
  <main class="page product-list">
    <div class="container">
      <section
        v-for="section in sections"
        :key="section.category"
        class="product-list__section"
      >
        <h2 class="product-list__section-title">{{ section.label }}</h2>
        <div class="product-list__grid">
          <ProductCard
            v-for="product in section.products"
            :key="product.id"
            :product="product"
          />
        </div>
      </section>
    </div>
  </main>
</template>

<script setup>
import { computed } from 'vue'
import ProductCard from '@/components/ProductCard.vue'
import products from '@/assets/products.json'
import { groupByCategory } from '@/utils/categories'

const sections = computed(() => groupByCategory(products))
</script>

<style scoped>
.product-list__section {
  margin-bottom: 48px;
}

.product-list__section-title {
  font-size: 18px;
  font-weight: 700;
  color: var(--buhler-teal);
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 2px solid var(--buhler-teal-mid);
}

.product-list__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
}
</style>
