
'use client';

import { useCartStore } from '@/zustand/cart/cart-store';
import { useEffect } from 'react';


export default function CartProvider({children}: {children: React.ReactNode}) {
  useEffect(() => {
    useCartStore.persist.rehydrate();
  }, []);

  return children;
}
