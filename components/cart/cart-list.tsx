
'use client';

import useCart from '@/hooks/cart/use-cart';
import CartItem from './cart-item';

export default function CartList() {
  const { items, hasHydrated } = useCart();

  if (!hasHydrated) {
    return <p>Loading cart...</p>;
  }

  if (items.length === 0) {
    return (
      <div className="py-10 text-center">
        <h2 className="text-xl font-semibold">
          Your cart is empty
        </h2>
        <p className="text-muted-foreground">
          Start adding products to your cart.
        </p>
      </div>
    );
  }

  return (
    <div>
      {items.map((item) => (
        <CartItem
          key={`${item.storeId}-${item.id}`}
          item={item}
        />
      ))}
    </div>
  );
}
