'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import useCart from '@/hooks/cart/use-cart';
import useImports from '@/hooks/use-imports';
import CartItem from './cart-item';
import CartEmptyState from './cart-empty-state';
import CartLoadingSkeleton from './cart-loading-skeleton';

export default function CartList() {
  const { items, totalItems, hasHydrated } = useCart();
  const { tCart, isArabic } = useImports();

  if (!hasHydrated) {
    return <CartLoadingSkeleton />;
  }

  if (items.length === 0) {
    return <CartEmptyState />;
  }

  return (
    <Card className="overflow-hidden gap-0 p-0">
      <CardHeader className="flex flex-row items-center justify-between border-b bg-muted/30 px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <CardTitle className="text-base font-semibold">{tCart('title')}</CardTitle>
          <Badge variant="secondary">{tCart('itemsCount', { count: totalItems })}</Badge>
        </div>

        <Link href="/">
          <Button type="button" variant="ghost" size="sm" className="gap-1.5 text-xs">
            <ArrowLeft className={`size-3.5 ${isArabic ? 'rotate-180' : ''}`} />
            {tCart('continueShopping')}
          </Button>
        </Link>
      </CardHeader>

      <CardContent className="divide-y p-0">
        {items.map((item) => (
          <CartItem
            key={`${item.storeId}-${item.id}-${item.variantKey ?? 'simple'}`}
            item={item}
          />
        ))}
      </CardContent>
    </Card>
  );
}
