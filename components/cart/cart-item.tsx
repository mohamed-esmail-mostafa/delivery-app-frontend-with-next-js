'use client';

import React from 'react';
import Image from 'next/image';
import { Layers, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/components/ui/toast';
import useCart from '@/hooks/cart/use-cart';
import useImports from '@/hooks/use-imports';
import type { CartItem as CartItemType } from '@/types/cart';

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { increaseQuantity, decreaseQuantity, removeItem } = useCart();
  const { tCart } = useImports();
  const currency = tCart('currency');

  const unitPrice = Number(item.price ?? 0);
  const lineTotal = unitPrice * item.quantity;

  const handleRemove = () => {
    removeItem(item.id, item.storeId, item.variantKey);
    toast.add({
      title: tCart('item.removedToast', { name: item.name }),
      type: 'success',
    });
  };

  return (
    <div className="flex flex-col gap-4 p-4 transition-colors hover:bg-muted/20 sm:flex-row sm:items-center sm:justify-between sm:p-5">
      {/* Thumbnail & Details */}
      <div className="flex min-w-0 flex-1 items-start gap-4">
        <div className="bg-muted relative size-20 shrink-0 overflow-hidden rounded-xl border">
          {item.image ? (
            <Image
              src={item.image}
              alt={item.name}
              fill
              unoptimized
              className="object-cover"
              sizes="80px"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <ShoppingBag className="text-muted-foreground/50 size-7" />
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-1.5">
          <h3 className="line-clamp-1 text-base font-semibold tracking-tight">{item.name}</h3>

          {item.selectedAttribute && (
            <Badge variant="secondary" className="gap-1 font-normal">
              <Layers className="size-3" />
              <span>{item.selectedAttribute.attributeName}:</span>
              <span className="font-semibold">{item.selectedAttribute.value}</span>
            </Badge>
          )}

          <p className="text-muted-foreground text-xs">
            {tCart('item.unitPrice')}:{' '}
            <span className="text-foreground font-medium" dir="ltr">
              {unitPrice.toLocaleString()} {currency}
            </span>
          </p>
        </div>
      </div>

      {/* Quantity Stepper, Line Subtotal & Remove */}
      <div className="flex items-center justify-between gap-4 sm:justify-end">
        <div className="bg-muted/40 flex items-center rounded-xl border p-1">
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={tCart('item.decrease')}
            onClick={() => decreaseQuantity(item.id, item.storeId, item.variantKey)}
            className="size-7 rounded-lg"
          >
            <Minus className="size-3.5" />
          </Button>

          <span className="min-w-8 text-center text-sm font-semibold tabular-nums">
            {item.quantity}
          </span>

          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={tCart('item.increase')}
            onClick={() => increaseQuantity(item.id, item.storeId, item.variantKey)}
            className="size-7 rounded-lg"
          >
            <Plus className="size-3.5" />
          </Button>
        </div>

        <div className="min-w-24 text-end">
          <p className="text-muted-foreground text-[11px]">{tCart('item.subtotal')}</p>
          <p className="text-primary text-sm font-bold tabular-nums sm:text-base" dir="ltr">
            {lineTotal.toLocaleString()} {currency}
          </p>
        </div>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={tCart('item.remove')}
          onClick={handleRemove}
          className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive shrink-0 rounded-xl"
        >
          <Trash2 className="size-4" />
        </Button>
      </div>
    </div>
  );
}
