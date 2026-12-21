import { CartProduct, CartState } from '@/types/cart';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

function resolveVariantKey(product: Pick<CartProduct, 'variantKey' | 'selectedAttribute'>): string {
  if (product.variantKey) return product.variantKey;
  if (product.selectedAttribute) {
    return `${product.selectedAttribute.attributeId}:${product.selectedAttribute.valueId ?? product.selectedAttribute.value}`;
  }
  return '';
}

function isSameCartLine(
  item: CartProduct,
  productId: number,
  storeId: number,
  variantKey?: string
): boolean {
  return (
    item.id === productId &&
    item.storeId === storeId &&
    resolveVariantKey(item) === (variantKey ?? '')
  );
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      hasHydrated: false,

      // Add product to cart
      addItem: (product: CartProduct, quantity = 1) =>
        set((state) => {
          const variantKey = resolveVariantKey(product);
          const normalizedProduct: CartProduct = {
            ...product,
            ...(variantKey ? { variantKey } : {}),
          };

          const existingItem = state.items.find((item) =>
            isSameCartLine(item, product.id, product.storeId, variantKey)
          );

          if (existingItem) {
            return {
              items: state.items.map((item) =>
                isSameCartLine(item, product.id, product.storeId, variantKey)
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
                ...normalizedProduct,
                quantity: Math.max(1, quantity),
              },
            ],
          };
        }),

      // Remove product
      removeItem: (productId, storeId, variantKey) =>
        set((state) => ({
          items: state.items.filter(
            (item) => !isSameCartLine(item, productId, storeId, variantKey)
          ),
        })),

      // Update quantity
      updateQuantity: (productId, storeId, quantity, variantKey) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter(
                  (item) => !isSameCartLine(item, productId, storeId, variantKey)
                )
              : state.items.map((item) =>
                  isSameCartLine(item, productId, storeId, variantKey)
                    ? { ...item, quantity }
                    : item
                ),
        })),

      // Increase quantity
      increaseQuantity: (productId, storeId, variantKey) =>
        set((state) => ({
          items: state.items.map((item) =>
            isSameCartLine(item, productId, storeId, variantKey)
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        })),

      // Decrease quantity
      decreaseQuantity: (productId, storeId, variantKey) =>
        set((state) => ({
          items: state.items
            .map((item) =>
              isSameCartLine(item, productId, storeId, variantKey)
                ? { ...item, quantity: item.quantity - 1 }
                : item
            )
            .filter((item) => item.quantity > 0),
        })),

      // Clear cart
      clearCart: () => set({ items: [] }),

      // Hydration
      setHasHydrated: (value) => set({ hasHydrated: value }),
    }),
    {
      name: 'delivery-cart',
      storage: createJSONStorage(() => localStorage),

      partialize: (state) =>
        ({
          items: state.items,
        }) as CartState,

      skipHydration: true,

      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
