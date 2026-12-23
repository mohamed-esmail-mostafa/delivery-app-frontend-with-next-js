'use client';

import React from 'react';
import { ArrowRight, Receipt, ShieldCheck, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { toast } from '@/components/ui/toast';
import useCart from '@/hooks/cart/use-cart';
import useImports from '@/hooks/use-imports';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function CartSummary() {
  const { totalItems, totalPrice, uniqueProducts, clearCart, hasHydrated } = useCart();
  const { tCart, isArabic } = useImports();
  const currency = tCart('currency');
  const router  = useRouter()

  if (!hasHydrated) {
    return (
      <Card>
        <CardContent className="space-y-4 p-5">
          <div className="bg-muted h-6 w-1/2 animate-pulse rounded" />
          <div className="bg-muted h-4 w-full animate-pulse rounded" />
          <div className="bg-muted h-4 w-full animate-pulse rounded" />
          <div className="bg-muted h-11 w-full animate-pulse rounded-xl" />
        </CardContent>
      </Card>
    );
  }

  const handleClearCart = () => {
    clearCart();
    toast.add({
      title: tCart('summary.clearedToast'),
      type: 'success',
    });
  };

  return (
    <Card className="sticky top-24 overflow-hidden">
      <CardHeader className="border-b bg-muted/30 pb-4">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Receipt className="text-primary size-5" />
          {tCart('summary.title')}
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4 pt-5">
        <div className="space-y-2.5 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">{tCart('summary.products')}</span>
            <span className="font-medium tabular-nums">{uniqueProducts}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">{tCart('summary.totalQuantity')}</span>
            <span className="font-medium tabular-nums">{totalItems}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">{tCart('summary.subtotal')}</span>
            <span className="font-medium tabular-nums" dir="ltr">
              {totalPrice.toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}{' '}
              {currency}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">{tCart('summary.deliveryLabel')}</span>
            <span className="text-muted-foreground text-xs">{tCart('summary.deliveryNote')}</span>
          </div>
        </div>

        <Separator />

        <div className="flex items-center justify-between">
          <span className="text-base font-semibold">{tCart('summary.total')}</span>
          <span className="text-primary text-xl font-bold tabular-nums" dir="ltr">
            {totalPrice.toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}{' '}
            {currency}
          </span>
        </div>
      </CardContent>

      <CardFooter className="flex flex-col gap-2.5 pt-2">
        <Button
          type="button"
          size="lg"
          disabled={totalItems === 0}
          className="w-full gap-2 rounded-xl"
          onClick={()=>router.push("/checkout")}
        >
          <span>{tCart('summary.checkout')}</span>
          <ArrowRight className={`size-4 ${isArabic ? 'rotate-180' : ''}`} />
        </Button>

        {totalItems > 0 && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleClearCart}
            className="text-destructive hover:bg-destructive/10 hover:text-destructive w-full gap-1.5"
          >
            <Trash2 className="size-4" />
            <span>{tCart('summary.clearCart')}</span>
          </Button>
        )}

        <div className="text-muted-foreground flex items-center justify-center gap-1.5 pt-1 text-[11px]">
          <ShieldCheck className="size-3.5 text-emerald-500" />
          <span>SwiftDeliver</span>
        </div>
      </CardFooter>
    </Card>
  );
}
