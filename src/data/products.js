// ============================================
// Mock Product Data — Ömrüm Couple Bracelets
// ============================================

export const products = [
  {
    id: 'black-rose-gold-set',
    slug: 'black-rose-gold-set',
    name: 'Black & Rose Gold Set',
    description: 'Classic Ömrüm couple bracelet set in black braided leather with rose gold plated bar. Personalize with your names for a truly unique gift.',
    price: 49.99,
    compareAtPrice: 69.99,
    images: ['/images/products/black-rose-gold-1.jpg'],
    category: 'matching',
    collection: 'omrum-bracelets',
    tags: ['couple', 'matching', 'bestseller', 'engraved'],
    variants: [
      { id: 'brg-his', label: 'His', size: 'M (19cm)' },
      { id: 'brg-hers', label: 'Hers', size: 'S (17cm)' },
    ],
    rating: 4.9,
    reviewCount: 247,
    inStock: true,
    featured: true,
  },
  {
    id: 'heart-cutout-set',
    slug: 'heart-cutout-set',
    name: 'Heart Cutout Set',
    description: 'Interlocking heart cutout design — when placed together, the hearts complete each other. Available in black and pink braided leather.',
    price: 54.99,
    compareAtPrice: 74.99,
    images: ['/images/products/heart-cutout-1.jpg'],
    category: 'matching',
    collection: 'heart-charm',
    tags: ['couple', 'heart', 'romantic', 'matching'],
    variants: [
      { id: 'hc-his', label: 'His (Black)', size: 'M (19cm)' },
      { id: 'hc-hers', label: 'Hers (Pink)', size: 'S (17cm)' },
    ],
    rating: 4.8,
    reviewCount: 183,
    inStock: true,
    featured: true,
  },
  {
    id: 'bar-name-bracelets',
    slug: 'bar-name-bracelets',
    name: 'Bar Name Bracelets',
    description: 'Elegant bar design with custom name engraving. Each bracelet features a polished rose gold bar on braided leather cord.',
    price: 44.99,
    compareAtPrice: 59.99,
    images: ['/images/products/bar-name-1.jpg'],
    category: 'matching',
    collection: 'name-engraved',
    tags: ['couple', 'engraved', 'personalized', 'name'],
    variants: [
      { id: 'bn-his', label: 'His', size: 'M (19cm)' },
      { id: 'bn-hers', label: 'Hers', size: 'S (17cm)' },
    ],
    rating: 4.7,
    reviewCount: 156,
    inStock: true,
    featured: true,
  },
  {
    id: 'personalized-couple-set',
    slug: 'personalized-couple-set',
    name: 'Personalized Couple Set',
    description: 'Our signature couple bracelet set with fully customizable name plates. Choose your names, initials, or a special date.',
    price: 59.99,
    compareAtPrice: 79.99,
    images: ['/images/products/personalized-couple-1.jpg'],
    category: 'matching',
    collection: 'name-engraved',
    tags: ['couple', 'personalized', 'engraved', 'premium'],
    variants: [
      { id: 'pc-his', label: 'His', size: 'M (19cm)' },
      { id: 'pc-hers', label: 'Hers', size: 'S (17cm)' },
    ],
    rating: 4.9,
    reviewCount: 312,
    inStock: true,
    featured: true,
  },
  {
    id: 'rose-gold-classic',
    slug: 'rose-gold-classic',
    name: 'Rose Gold Classic',
    description: 'Timeless rose gold plated bracelet with braided leather band. Perfect for everyday wear.',
    price: 29.99,
    compareAtPrice: 39.99,
    images: ['/images/products/rose-gold-classic-1.jpg'],
    category: 'individual',
    collection: 'omrum-bracelets',
    tags: ['individual', 'rose-gold', 'classic'],
    variants: [
      { id: 'rgc-s', label: 'Small', size: 'S (17cm)' },
      { id: 'rgc-m', label: 'Medium', size: 'M (19cm)' },
      { id: 'rgc-l', label: 'Large', size: 'L (21cm)' },
    ],
    rating: 4.6,
    reviewCount: 89,
    inStock: true,
    featured: false,
  },
  {
    id: 'infinity-heart-set',
    slug: 'infinity-heart-set',
    name: 'Infinity Heart Set',
    description: 'Symbol of endless love. Infinity heart charm on premium braided leather, available as a matching couple set.',
    price: 64.99,
    compareAtPrice: 84.99,
    images: ['/images/products/infinity-heart-1.jpg'],
    category: 'matching',
    collection: 'heart-charm',
    tags: ['couple', 'heart', 'infinity', 'premium'],
    variants: [
      { id: 'ih-his', label: 'His (Black)', size: 'M (19cm)' },
      { id: 'ih-hers', label: 'Hers (Pink)', size: 'S (17cm)' },
    ],
    rating: 4.8,
    reviewCount: 134,
    inStock: true,
    featured: false,
  },
  {
    id: 'minimalist-bar',
    slug: 'minimalist-bar',
    name: 'Minimalist Bar Bracelet',
    description: 'Sleek and understated bar bracelet. Engrave a small initial or symbol for a subtle personal touch.',
    price: 24.99,
    compareAtPrice: null,
    images: ['/images/products/minimalist-bar-1.jpg'],
    category: 'individual',
    collection: 'name-engraved',
    tags: ['individual', 'minimalist', 'engraved'],
    variants: [
      { id: 'mb-s', label: 'Small', size: 'S (17cm)' },
      { id: 'mb-m', label: 'Medium', size: 'M (19cm)' },
    ],
    rating: 4.5,
    reviewCount: 67,
    inStock: true,
    featured: false,
  },
  {
    id: 'king-queen-set',
    slug: 'king-queen-set',
    name: 'King & Queen Set',
    description: 'Crown-engraved couple bracelet set. His "King" and Hers "Queen" on premium rose gold bars.',
    price: 54.99,
    compareAtPrice: 69.99,
    images: ['/images/products/king-queen-1.jpg'],
    category: 'matching',
    collection: 'omrum-bracelets',
    tags: ['couple', 'matching', 'crown', 'king', 'queen'],
    variants: [
      { id: 'kq-his', label: 'His (King)', size: 'M (19cm)' },
      { id: 'kq-hers', label: 'Hers (Queen)', size: 'S (17cm)' },
    ],
    rating: 4.7,
    reviewCount: 198,
    inStock: true,
    featured: false,
  },
];

export function getProductBySlug(slug) {
  return products.find((p) => p.slug === slug) || null;
}

export function getProductsByCollection(collectionSlug) {
  return products.filter((p) => p.collection === collectionSlug);
}

export function getFeaturedProducts() {
  return products.filter((p) => p.featured);
}

export function getMatchingProducts() {
  return products.filter((p) => p.category === 'matching');
}
