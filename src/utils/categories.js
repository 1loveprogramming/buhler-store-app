/**
 * Maps raw product category keys to human-readable section labels,
 * and defines the display order for the product list page.
 */
export const CATEGORY_META = {
  machine_roller:      { label: 'Rollers',           order: 1 },
  machine_sorter:      { label: 'Optical Sorters',   order: 2 },
  machine_dryer:       { label: 'Dryers',            order: 3 },
  machine_die_casting: { label: 'Die Casting',       order: 4 },
}

/**
 * Returns the display label for a category key.
 * Falls back gracefully for unknown categories.
 * @param {string} category
 * @returns {string}
 */
export function categoryLabel(category) {
  return CATEGORY_META[category]?.label ?? category
}

/**
 * Groups a flat product array into ordered sections.
 * @param {Object[]} products
 * @returns {{ category: string, label: string, products: Object[] }[]}
 */
export function groupByCategory(products) {
  const map = {}
  for (const product of products) {
    if (!map[product.category]) {
      map[product.category] = []
    }
    map[product.category].push(product)
  }

  return Object.entries(map)
    .map(([category, items]) => ({
      category,
      label: categoryLabel(category),
      order: CATEGORY_META[category]?.order ?? 99,
      products: items,
    }))
    .sort((a, b) => a.order - b.order)
}
