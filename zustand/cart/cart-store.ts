
import { CartProduct, CartState } from '@/types/cart';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';



export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      hasHydrated: false,

      // Add product to cart
      addItem: (product: CartProduct, quantity = 1) =>
        set((state) => {
          const existingItem = state.items.find(
            (item) =>
              item.id === product.id &&
              item.storeId === product.storeId
          );

          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.id === product.id &&
                item.storeId === product.storeId
                  ? {
                      ...item,
                      quantity: item.quantity + quantity,
                    }
                  : item
              ),
            };
          }

          return {
            items: [
              ...state.items,
              {
                ...product,
                quantity: Math.max(1, quantity),
              },
            ],
          };
        }),

      // Remove product
      removeItem: (productId, storeId) =>
        set((state) => ({
          items: state.items.filter(
            (item) =>
              !(item.id === productId && item.storeId === storeId)
          ),
        })),

      // Update quantity
      updateQuantity: (productId, storeId, quantity) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter(
                  (item) =>
                    !(item.id === productId &&
                      item.storeId === storeId)
                )
              : state.items.map((item) =>
                  item.id === productId &&
                  item.storeId === storeId
                    ? { ...item, quantity }
                    : item
                ),
        })),

      // Increase quantity
      increaseQuantity: (productId, storeId) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.id === productId && item.storeId === storeId
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        })),

      // Decrease quantity
      decreaseQuantity: (productId, storeId) =>
        set((state) => ({
          items: state.items
            .map((item) =>
              item.id === productId && item.storeId === storeId
                ? { ...item, quantity: item.quantity - 1 }
                : item
            )
            .filter((item) => item.quantity > 0),
        })),

      // Clear cart
      clearCart: () => set({ items: [] }),

      // Hydration
      setHasHydrated: (value) =>
        set({ hasHydrated: value }),
    }),
    {
      name: 'delivery-cart',
      storage: createJSONStorage(() => localStorage),

      // Don't persist hydration state
      partialize: (state) => ({
        items: state.items,
      }) as CartState,

      // Handle Next.js hydration
      skipHydration: true,

      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
