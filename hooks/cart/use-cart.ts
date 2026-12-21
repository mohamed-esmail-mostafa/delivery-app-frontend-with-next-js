
'use client';

import { useCartStore } from '@/zustand/cart/cart-store';
import { useMemo } from 'react';


export default function useCart() {
  const items = useCartStore((state) => state.items);

  const hasHydrated = useCartStore(
    (state) => state.hasHydrated
  );

  const addItem = useCartStore((state) => state.addItem);
  const removeItem = useCartStore((state) => state.removeItem);

  const updateQuantity = useCartStore(
    (state) => state.updateQuantity
  );

  const increaseQuantity = useCartStore(
    (state) => state.increaseQuantity
  );

  const decreaseQuantity = useCartStore(
    (state) => state.decreaseQuantity
  );

  const clearCart = useCartStore((state) => state.clearCart);

  const summary = useMemo(() => {
    return {
      totalItems: items.reduce(
        (total, item) => total + item.quantity,
        0
      ),

      totalPrice: items.reduce(
        (total, item) => total + item.price * item.quantity,
        0
      ),

      uniqueProducts: items.length,
    };
  }, [items]);

  return {
    items,
    hasHydrated,

    ...summary,

    addItem,
    removeItem,
    updateQuantity,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
  };
}
