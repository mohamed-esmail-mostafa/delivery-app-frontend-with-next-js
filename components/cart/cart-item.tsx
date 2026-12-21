'use client';

import useCart from '@/hooks/cart/use-cart';
import type { CartItem as CartItemType } from '@/types/cart';

interface Props {
  item: CartItemType;
}

export default function CartItem({ item }: Props) {
  const { increaseQuantity, decreaseQuantity, removeItem } = useCart();

  return (
    <div className="flex items-center justify-between gap-4 border-b p-4">
      <div className="flex-1">
        <h3 className="font-semibold">{item.name}</h3>

        {item.selectedAttribute && (
          <p className="text-muted-foreground mt-0.5 text-xs">
            {item.selectedAttribute.attributeName}:{' '}
            <span className="font-medium text-foreground">{item.selectedAttribute.value}</span>
          </p>
        )}

        <p className="text-muted-foreground text-sm">{item.price} EGP</p>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => decreaseQuantity(item.id, item.storeId, item.variantKey)}
          className="rounded border px-3 py-1"
        >
          -
        </button>

        <span>{item.quantity}</span>

        <button
          type="button"
          onClick={() => increaseQuantity(item.id, item.storeId, item.variantKey)}
          className="rounded border px-3 py-1"
        >
          +
        </button>
      </div>

      <button
        type="button"
        onClick={() => removeItem(item.id, item.storeId, item.variantKey)}
        className="text-red-500"
      >
        Remove
      </button>
    </div>
  );
}
