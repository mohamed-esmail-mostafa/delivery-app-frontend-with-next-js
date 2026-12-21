
'use client';

import useCart from '@/hooks/cart/use-cart';

export default function CartSummary() {
  const {
    totalItems,
    totalPrice,
    uniqueProducts,
    clearCart,
    hasHydrated,
  } = useCart();

  if (!hasHydrated) return null;

  return (
    <div className="rounded-xl border p-5 space-y-4">

      <h2 className="text-xl font-bold">
        Cart Summary
      </h2>

      <div className="flex justify-between">
        <span>Products</span>
        <span>{uniqueProducts}</span>
      </div>

      <div className="flex justify-between">
        <span>Total Quantity</span>
        <span>{totalItems}</span>
      </div>

      <div className="flex justify-between font-bold">
        <span>Total Price</span>
        <span>{totalPrice.toFixed(2)} EGP</span>
      </div>

      <button
        onClick={clearCart}
        className="w-full rounded-lg bg-red-500 p-2 text-white"
      >
        Clear Cart
      </button>

      <button
        disabled={totalItems === 0}
        className="w-full rounded-lg bg-primary p-3 text-white disabled:opacity-50"
      >
        Checkout
      </button>

    </div>
  );
}
