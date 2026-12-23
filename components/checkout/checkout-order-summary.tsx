'use client';

import React from 'react';
import { ArrowRight, Layers, Loader2, Receipt, ShieldCheck, Store } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import useImports from '@/hooks/use-imports';
import { CartItem } from '@/types/cart';

export interface GroupedStoreCart {
  storeId: number;
  items: CartItem[];
  totalPrice: number;
}

interface CheckoutOrderSummaryProps {
  groupedStores: GroupedStoreCart[];
  subtotal: number;
  deliveryFee: number;
  isSubmitting: boolean;
}

export default function CheckoutOrderSummary({
  groupedStores,
  subtotal,
  deliveryFee,
  isSubmitting,
}: CheckoutOrderSummaryProps) {
  const { tCheckout, isArabic } = useImports();
  const currency = tCheckout('currency');
  const grandTotal = subtotal + deliveryFee;

  return (
    <Card className="sticky top-24 overflow-hidden">
      <CardHeader className="border-b bg-muted/30 pb-4">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Receipt className="text-primary size-5" />
          {tCheckout('summary.title')}
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4 pt-5">
        {/* Grouped Items by Store */}
        <div className="max-h-80 space-y-4 overflow-y-auto pe-1">
          {groupedStores.map((group) => (
            <div key={group.storeId} className="bg-muted/30 space-y-2.5 rounded-xl border p-3">
              <div className="flex items-center justify-between border-b pb-2">
                <span className="flex items-center gap-1.5 text-xs font-semibold">
                  <Store className="text-primary size-3.5" />
                  {tCheckout('summary.storeGroup', { id: group.storeId })}
                </span>
                <Badge variant="outline" className="text-[11px]">
                  {tCheckout('summary.itemsCount', { count: group.items.length })}
                </Badge>
              </div>

              <div className="space-y-2">
                {group.items.map((item) => (
                  <div
                    key={`${item.storeId}-${item.id}-${item.variantKey ?? 'simple'}`}
                    className="flex items-start justify-between gap-2 text-xs"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium">{item.name}</p>
                      <div className="text-muted-foreground mt-0.5 flex flex-wrap items-center gap-1.5">
                        <span>{tCheckout('summary.quantityShort', { count: item.quantity })}</span>
                        {item.selectedAttribute && (
                          <span className="inline-flex items-center gap-0.5 rounded bg-background px-1.5 py-0.5 text-[10px]">
                            <Layers className="size-2.5" />
                            {item.selectedAttribute.attributeName}: {item.selectedAttribute.value}
                          </span>
                        )}
                      </div>
                    </div>

                    <span className="shrink-0 font-semibold tabular-nums" dir="ltr">
                      {(Number(item.price) * item.quantity).toLocaleString()} {currency}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <Separator />

        <div className="space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">{tCheckout('summary.subtotal')}</span>
            <span className="font-medium tabular-nums" dir="ltr">
              {subtotal.toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}{' '}
              {currency}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">{tCheckout('summary.deliveryFee')}</span>
            <span className="font-medium tabular-nums" dir="ltr">
              {deliveryFee.toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}{' '}
              {currency}
            </span>
          </div>
        </div>

        <Separator />

        <div className="flex items-center justify-between">
          <span className="text-base font-semibold">{tCheckout('summary.total')}</span>
          <span className="text-primary text-xl font-bold tabular-nums" dir="ltr">
            {grandTotal.toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}{' '}
            {currency}
          </span>
        </div>
      </CardContent>

      <CardFooter className="flex flex-col gap-2 pt-2">
        <Button
          type="submit"
          size="lg"
          disabled={isSubmitting || groupedStores.length === 0}
          className="w-full gap-2 rounded-xl"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              <span>{tCheckout('summary.placingOrder')}</span>
            </>
          ) : (
            <>
              <span>{tCheckout('summary.placeOrder')}</span>
              <ArrowRight className={`size-4 ${isArabic ? 'rotate-180' : ''}`} />
            </>
          )}
        </Button>

        <div className="text-muted-foreground flex items-center justify-center gap-1.5 pt-1 text-[11px]">
          <ShieldCheck className="size-3.5 text-emerald-500" />
          <span>SwiftDeliver</span>
        </div>
      </CardFooter>
    </Card>
  );
}
