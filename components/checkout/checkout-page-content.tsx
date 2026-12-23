'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AxiosError } from 'axios';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { ArrowLeft, ArrowRight, CreditCard, ShoppingBag } from 'lucide-react';
import HomeHeader from '@/components/home/home-header';
import BottomNavigation from '@/components/common/bottom-navigation/bottom-navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from '@/components/ui/toast';
import useCart from '@/hooks/cart/use-cart';
import useAreasPlace from '@/hooks/places/use-areas-place';
import useAuth from '@/hooks/auth/use-auth';
import useImports from '@/hooks/use-imports';
import useCreateOrder from '@/hooks/orders/use-create-order';
import { getOrCreateDeviceId } from '@/lib/device-id';
import { AreaOption, CreateOrderPayload } from '@/types/order';
import CheckoutShippingForm, {
  CheckoutFormValues,
  resolveAreaFee,
} from './checkout-shipping-form';
import CheckoutOrderSummary, { GroupedStoreCart } from './checkout-order-summary';

export const ORDER_RECEIPT_STORAGE_PREFIX = 'order_receipt_';

export default function CheckoutPageContent() {
  const router = useRouter();
  const { items, totalPrice, clearCart, hasHydrated } = useCart();
  const { user } = useAuth();
  const { areas = [], areasIsError, areasIsLoading, areasRefetch } = useAreasPlace();
  const { tCheckout, isArabic } = useImports();
  const createOrderMutation = useCreateOrder();
  const [deviceId, setDeviceId] = useState('');

  useEffect(() => {
    setDeviceId(getOrCreateDeviceId());
  }, []);

  const areaList: AreaOption[] = useMemo(
    () => (Array.isArray(areas) ? areas : []),
    [areas]
  );

  const groupedStores: GroupedStoreCart[] = useMemo(() => {
    const map = new Map<number, GroupedStoreCart>();

    for (const item of items) {
      const existing = map.get(item.storeId);
      const lineTotal = Number(item.price ?? 0) * item.quantity;

      if (existing) {
        existing.items.push(item);
        existing.totalPrice += lineTotal;
      } else {
        map.set(item.storeId, {
          storeId: item.storeId,
          items: [item],
          totalPrice: lineTotal,
        });
      }
    }

    return Array.from(map.values());
  }, [items]);

  const validationSchema = useMemo(
    () =>
      Yup.object({
        customer_name: Yup.string()
          .trim()
          .min(2, tCheckout('validation.nameMin'))
          .required(tCheckout('validation.nameRequired')),
        phone: Yup.string()
          .trim()
          .matches(/^[0-9+]{7,20}$/, tCheckout('validation.phoneInvalid'))
          .required(tCheckout('validation.phoneRequired')),
        areaId:
          areaList.length > 0
            ? Yup.string().required(tCheckout('validation.areaRequired'))
            : Yup.string().notRequired(),
        delivery_address: Yup.string()
          .trim()
          .min(5, tCheckout('validation.addressMin'))
          .required(tCheckout('validation.addressRequired')),
        payment_method: Yup.string().required(),
      }),
    [tCheckout, areaList.length]
  );

  const formik = useFormik<CheckoutFormValues>({
    initialValues: {
      customer_name: user?.name ?? '',
      phone: '',
      areaId: '',
      delivery_address: '',
      payment_method: 'cash',
    },
    enableReinitialize: true,
    validationSchema,
    onSubmit: async (values) => {
      if (groupedStores.length === 0) return;

      const selectedArea = areaList.find((a) => String(a.id) === values.areaId);
      const deliveryFee = resolveAreaFee(selectedArea);
      const uniqueNumber = deviceId || getOrCreateDeviceId();

      const payload: CreateOrderPayload = {
        customer_name: values.customer_name.trim(),
        phone: values.phone.trim(),
        delivery_address: values.delivery_address.trim(),
        ...(selectedArea
          ? { areaId: selectedArea.id, area_name: selectedArea.name }
          : {}),
        ...(user?.id ? { userId: user.id } : {}),
        ...(uniqueNumber ? { unique_number: uniqueNumber } : {}),
        delivery_fee: deliveryFee,
        payment_method: values.payment_method,
        stores: groupedStores.map((group) => ({
          store_id: group.storeId,
          total_price: group.totalPrice,
          items: group.items.map((item) => ({
            name: item.name,
            price: Number(item.price ?? 0),
            quantity: item.quantity,
            image: item.image ?? null,
            ...(item.selectedAttribute
              ? {
                  selectedAttribute: {
                    name: item.selectedAttribute.attributeName,
                    value: item.selectedAttribute.value,
                    price: Number(item.selectedAttribute.price ?? 0),
                  },
                }
              : {}),
          })),
        })),
      };

      try {
        const response = await createOrderMutation.mutateAsync(payload);

        if (typeof window !== 'undefined' && response?.order_group?.group_code) {
          window.sessionStorage.setItem(
            `${ORDER_RECEIPT_STORAGE_PREFIX}${response.order_group.group_code}`,
            JSON.stringify(response)
          );
        }

        clearCart();
        toast.add({
          title: tCheckout('toast.orderSuccess'),
          type: 'success',
        });

        router.replace(`/checkout/success/${response.order_group.group_code}`);
      } catch (error) {
        const axiosError = error as AxiosError<{ message?: string | string[] }>;
        const serverMessage = axiosError?.response?.data?.message;
        const formattedMessage = Array.isArray(serverMessage)
          ? serverMessage.join(', ')
          : serverMessage;

        toast.add({
          title: formattedMessage || tCheckout('toast.orderError'),
          type: 'error',
        });
      }
    },
  });

  const selectedArea = areaList.find((a) => String(a.id) === formik.values.areaId);
  const deliveryFee = resolveAreaFee(selectedArea);

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <HomeHeader />

      <main className="mx-auto w-full max-w-7xl px-4 py-6 pb-24 md:px-6 md:py-10 md:pb-12">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 text-primary flex size-11 items-center justify-center rounded-2xl">
              <CreditCard className="size-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                {tCheckout('title')}
              </h1>
              <p className="text-muted-foreground text-sm">{tCheckout('subtitle')}</p>
            </div>
          </div>

          <Link href="/cart">
            <Button type="button" variant="outline" size="sm" className="gap-1.5 rounded-xl">
              <ArrowLeft className={`size-4 ${isArabic ? 'rotate-180' : ''}`} />
              <span>{tCheckout('backToCart')}</span>
            </Button>
          </Link>
        </div>

        {!hasHydrated ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-2">
              <div className="bg-muted h-72 animate-pulse rounded-2xl" />
              <div className="bg-muted h-44 animate-pulse rounded-2xl" />
            </div>
            <div className="bg-muted h-80 animate-pulse rounded-2xl" />
          </div>
        ) : items.length === 0 ? (
          <Card className="border-dashed">
            <CardContent className="flex flex-col items-center justify-center px-6 py-16 text-center">
              <div className="bg-primary/10 text-primary mb-4 flex size-16 items-center justify-center rounded-full">
                <ShoppingBag className="size-8" />
              </div>
              <h2 className="text-xl font-semibold">{tCheckout('empty.title')}</h2>
              <p className="text-muted-foreground mt-2 max-w-md text-sm">
                {tCheckout('empty.description')}
              </p>
              <Link href="/" className="mt-6">
                <Button size="lg" className="gap-2 rounded-xl">
                  <span>{tCheckout('empty.cta')}</span>
                  <ArrowRight className={`size-4 ${isArabic ? 'rotate-180' : ''}`} />
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <form onSubmit={formik.handleSubmit}>
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3 lg:gap-8">
              <div className="lg:col-span-2">
                <CheckoutShippingForm
                  formik={formik}
                  areas={areaList}
                  areasIsLoading={areasIsLoading}
                  areasIsError={areasIsError}
                  areasRefetch={areasRefetch}
                />
              </div>

              <div>
                <CheckoutOrderSummary
                  groupedStores={groupedStores}
                  subtotal={totalPrice}
                  deliveryFee={deliveryFee}
                  isSubmitting={createOrderMutation.isPending}
                />
              </div>
            </div>
          </form>
        )}
      </main>

      <BottomNavigation />
    </div>
  );
}
