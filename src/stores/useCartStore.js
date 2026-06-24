import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CART_STORAGE_KEY } from '../utils/constants';

/**
 * Cart Store — Zustand with localStorage persistence
 * Manages cart items, quantities, and computed totals
 */
const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],

      // --- Computed ---
      get itemCount() {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      },

      get total() {
        return get().items.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0
        );
      },

      // --- Actions ---
      addItem: (product, variantId = null, quantity = 1) => {
        set((state) => {
          const cartKey = variantId ? `${product.id}-${variantId}` : product.id;
          const existingIndex = state.items.findIndex(
            (item) => item.cartKey === cartKey
          );

          if (existingIndex > -1) {
            const newItems = [...state.items];
            newItems[existingIndex] = {
              ...newItems[existingIndex],
              quantity: newItems[existingIndex].quantity + quantity,
            };
            return { items: newItems };
          }

          const variant = variantId
            ? product.variants?.find((v) => v.id === variantId)
            : null;

          return {
            items: [
              ...state.items,
              {
                cartKey,
                productId: product.id,
                name: product.name,
                price: product.price,
                image: product.images?.[0] || '',
                variant: variant?.label || null,
                variantId,
                quantity,
                slug: product.slug,
              },
            ],
          };
        });
      },

      removeItem: (cartKey) => {
        set((state) => ({
          items: state.items.filter((item) => item.cartKey !== cartKey),
        }));
      },

      updateQuantity: (cartKey, quantity) => {
        if (quantity < 1) return;
        set((state) => ({
          items: state.items.map((item) =>
            item.cartKey === cartKey ? { ...item, quantity } : item
          ),
        }));
      },

      clearCart: () => set({ items: [] }),
    }),
    {
      name: CART_STORAGE_KEY,
      partialize: (state) => ({ items: state.items }),
    }
  )
);

// Selector helpers to prevent unnecessary re-renders
export const selectCartItems = (state) => state.items;
export const selectCartItemCount = (state) =>
  state.items.reduce((sum, item) => sum + item.quantity, 0);
export const selectCartTotal = (state) =>
  state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
export const selectAddItem = (state) => state.addItem;
export const selectRemoveItem = (state) => state.removeItem;
export const selectUpdateQuantity = (state) => state.updateQuantity;
export const selectClearCart = (state) => state.clearCart;

export default useCartStore;
