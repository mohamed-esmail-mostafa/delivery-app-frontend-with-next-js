'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Layers,
  MapPin,
  PackageCheck,
  Phone,
  Receipt,
  ShoppingBag,
  Store,
  User,
} from 'lucide-react';
import HomeHeader from '@/components/home/home-header';
import BottomNavigation from '@/components/common/bottom-navigation/bottom-navigation';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { toast } from '@/components/ui/toast';
import useImports from '@/hooks/use-imports';
import { CreateOrderResponse } from '@/types/order';
import { ORDER_RECEIPT_STORAGE_PREFIX } from './checkout-page-content';

export default function OrderSuccessContent() {
  const { code } = useParams<{ code: string }>();
  const { tCheckout, isArabic } = useImports();
  const [receipt, setReceipt] = useState<CreateOrderResponse | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!code || typeof window === 'undefined') {
      setHydrated(true);
      return;
    }

    try {
      const raw = window.sessionStorage.getItem(`${ORDER_RECEIPT_STORAGE_PREFIX}${code}`);
      if (raw) {
        setReceipt(JSON.parse(raw) as CreateOrderResponse);
      }
    } catch {
      setReceipt(null);
    } finally {
      setHydrated(true);
    }
  }, [code]);

  const handleCopyCode = async () => {
    const orderCode = receipt?.order_group?.group_code || code;
    if (!orderCode) return;
    try {
      await navigator.clipboard.writeText(orderCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.add({ title: tCheckout('toast.orderError'), type: 'error' });
    }
  };

  const currency = tCheckout('currency');

  const itemsSubtotal = (receipt?.orders ?? []).reduce(
    (sum, order) => sum + Number(order.total_price ?? 0),
    0
  );
  const deliveryFee = Number(receipt?.order_group?.delivery_fee ?? 0);
  const grandTotal = itemsSubtotal + deliveryFee;

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <HomeHeader />

      <main className="mx-auto w-full max-w-4xl px-4 py-6 pb-24 md:px-6 md:py-10 md:pb-12">
        {!hydrated ? (
          <div className="space-y-4">
            <div className="bg-muted h-44 animate-pulse rounded-2xl" />
            <div className="bg-muted h-60 animate-pulse rounded-2xl" />
          </div>
        ) : !receipt ? (
          <Card className="border-dashed">
            <CardContent className="flex flex-col items-center justify-center px-6 py-16 text-center">
              <div className="bg-primary/10 text-primary mb-4 flex size-16 items-center justify-center rounded-full">
                <PackageCheck className="size-8" />
              </div>
              <h1 className="text-xl font-bold">{tCheckout('success.notFoundTitle')}</h1>
              <p className="text-muted-foreground mt-2 max-w-md text-sm">
                {tCheckout('success.notFoundDescription', { code })}
              </p>
              <Link href="/" className="mt-6">
                <Button size="lg" className="gap-2 rounded-xl">
                  <span>{tCheckout('success.continueShopping')}</span>
                  <ArrowRight className={`size-4 ${isArabic ? 'rotate-180' : ''}`} />
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {/* Hero Confirmation Card */}
            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardContent className="flex flex-col items-center gap-4 p-6 text-center sm:p-8">
                <div className="flex size-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="size-9" />
                </div>

                <div className="space-y-1.5">
                  <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    {tCheckout('success.title')}
                  </h1>
                  <p className="text-muted-foreground max-w-lg text-sm">
                    {tCheckout('success.subtitle')}
                  </p>
                </div>

                <div className="bg-background flex flex-wrap items-center justify-center gap-3 rounded-xl border px-4 py-2.5 shadow-xs">
                  <span className="text-muted-foreground text-xs font-medium">
                    {tCheckout('success.orderNumber')}:
                  </span>
                  <span className="font-mono text-base font-bold tracking-wider" dir="ltr">
                    {receipt.order_group.group_code}
                  </span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={handleCopyCode}
                    className="h-7 px-2 text-xs"
                  >
                    {copied ? (
                      <>
                        <Check className="me-1 size-3.5 text-emerald-500" />
                        {tCheckout('success.copied')}
                      </>
                    ) : (
                      <>
                        <Copy className="me-1 size-3.5" />
                        {tCheckout('success.copyCode')}
                      </>
                    )}
                  </Button>
                  <Badge variant="secondary">
                    {tCheckout(`success.statuses.${receipt.order_group.status}`)}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Customer & Delivery Details */}
            <Card>
              <CardHeader className="border-b bg-muted/30 pb-3.5">
                <CardTitle className="flex items-center gap-2 text-base">
                  <User className="text-primary size-4" />
                  {tCheckout('success.customerDetails')}
                </CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 gap-4 pt-4 text-sm sm:grid-cols-2">
                <div>
                  <p className="text-muted-foreground text-xs">{tCheckout('success.customerName')}</p>
                  <p className="mt-0.5 font-medium">{receipt.order_group.customer_name || '-'}</p>
                </div>

                <div>
                  <p className="text-muted-foreground text-xs">{tCheckout('success.phone')}</p>
                  <p className="mt-0.5 flex items-center gap-1.5 font-medium" dir="ltr">
                    <Phone className="text-muted-foreground size-3.5" />
                    {receipt.order_group.phone || '-'}
                  </p>
                </div>

                <div>
                  <p className="text-muted-foreground text-xs">{tCheckout('success.area')}</p>
                  <p className="mt-0.5 font-medium">{receipt.order_group.area_name || '-'}</p>
                </div>

                <div>
                  <p className="text-muted-foreground text-xs">{tCheckout('success.paymentMethod')}</p>
                  <p className="mt-0.5 font-medium">
                    {tCheckout(`payment.methods.${receipt.order_group.payment_method}.label`)}
                  </p>
                </div>

                <div className="sm:col-span-2">
                  <p className="text-muted-foreground text-xs">{tCheckout('success.address')}</p>
                  <p className="mt-0.5 flex items-start gap-1.5 font-medium">
                    <MapPin className="text-muted-foreground mt-0.5 size-3.5 shrink-0" />
                    <span>{receipt.order_group.delivery_address || '-'}</span>
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Per-Store Order Breakdown */}
            <Card>
              <CardHeader className="border-b bg-muted/30 pb-3.5">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Store className="text-primary size-4" />
                  {tCheckout('success.storeOrders')}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 pt-4">
                {receipt.orders.map((order) => (
                  <div key={order.id} className="space-y-3 rounded-xl border p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-2.5">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold">
                          {tCheckout('success.storeTitle', { id: order.storeId })}
                        </span>
                        <Badge variant="outline" className="text-[11px]">
                          #{order.id}
                        </Badge>
                      </div>
                      <Badge variant="secondary">
                        {tCheckout(`success.statuses.${order.status}`)}
                      </Badge>
                    </div>

                    <div className="divide-y">
                      {order.items.map((item, idx) => (
                        <div
                          key={`${order.id}-${idx}`}
                          className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <div className="bg-muted relative size-12 shrink-0 overflow-hidden rounded-lg border">
                              {item.image ? (
                                <Image
                                  src={item.image}
                                  alt={item.name}
                                  fill
                                  unoptimized
                                  className="object-cover"
                                />
                              ) : (
                                <div className="flex h-full w-full items-center justify-center">
                                  <ShoppingBag className="text-muted-foreground/50 size-5" />
                                </div>
                              )}
                            </div>

                            <div className="min-w-0">
                              <p className="truncate text-sm font-medium">{item.name}</p>
                              <div className="text-muted-foreground mt-0.5 flex flex-wrap items-center gap-1.5 text-xs">
                                <span>
                                  {tCheckout('summary.quantityShort', { count: item.quantity })}
                                </span>
                                {item.attribute_name && item.attribute_value && (
                                  <Badge variant="secondary" className="gap-1 px-1.5 py-0 text-[10px]">
                                    <Layers className="size-2.5" />
                                    {item.attribute_name}: {item.attribute_value}
                                  </Badge>
                                )}
                              </div>
                            </div>
                          </div>

                          <span className="shrink-0 text-sm font-semibold tabular-nums" dir="ltr">
                            {(Number(item.price) * item.quantity).toLocaleString()} {currency}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between border-t pt-2.5 text-sm font-semibold">
                      <span>{tCheckout('success.storeTotal')}</span>
                      <span className="text-primary tabular-nums" dir="ltr">
                        {Number(order.total_price).toLocaleString()} {currency}
                      </span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Payment Totals */}
            <Card>
              <CardHeader className="border-b bg-muted/30 pb-3.5">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Receipt className="text-primary size-4" />
                  {tCheckout('success.totalsTitle')}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2.5 pt-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">{tCheckout('success.itemsSubtotal')}</span>
                  <span className="font-medium tabular-nums" dir="ltr">
                    {itemsSubtotal.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}{' '}
                    {currency}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">{tCheckout('success.deliveryFee')}</span>
                  <span className="font-medium tabular-nums" dir="ltr">
                    {deliveryFee.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}{' '}
                    {currency}
                  </span>
                </div>

                <Separator className="my-2" />

                <div className="flex items-center justify-between text-base font-bold">
                  <span>{tCheckout('success.grandTotal')}</span>
                  <span className="text-primary text-lg tabular-nums" dir="ltr">
                    {grandTotal.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}{' '}
                    {currency}
                  </span>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-center pt-2">
              <Link href="/">
                <Button size="lg" className="gap-2 rounded-xl">
                  <span>{tCheckout('success.continueShopping')}</span>
                  <ArrowRight className={`size-4 ${isArabic ? 'rotate-180' : ''}`} />
                </Button>
              </Link>
            </div>
          </div>
        )}
      </main>

      <BottomNavigation />
    </div>
  );
}
