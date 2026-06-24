/**
 * Product Service
 * Abstraction over product data — currently uses mock data.
 * Replace internals with api.get() calls when backend is ready.
 */
import { products, getProductBySlug, getProductsByCollection, getFeaturedProducts, getMatchingProducts } from '../data/products';
import { collections, getCollectionBySlug } from '../data/collections';

// Simulate network delay for realistic UX
const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms));

export const productService = {
  async getAllProducts() {
    await delay();
    return products;
  },

  async getProductBySlug(slug) {
    await delay(200);
    return getProductBySlug(slug);
  },

  async getProductsByCollection(collectionSlug) {
    await delay();
    return getProductsByCollection(collectionSlug);
  },

  async getFeaturedProducts() {
    await delay(200);
    return getFeaturedProducts();
  },

  async getMatchingProducts() {
    await delay(200);
    return getMatchingProducts();
  },

  async getAllCollections() {
    await delay(200);
    return collections;
  },

  async getCollectionBySlug(slug) {
    await delay(150);
    return getCollectionBySlug(slug);
  },

  async searchProducts(query) {
    await delay(200);
    const q = query.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.includes(q))
    );
  },
};
