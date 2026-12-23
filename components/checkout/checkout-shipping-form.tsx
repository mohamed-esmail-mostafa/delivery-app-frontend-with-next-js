'use client';

import React from 'react';
import { FormikProps } from 'formik';
import {
  AlertCircle,
  Banknote,
  Check,
  CreditCard,
  Loader2,
  MapPin,
  RefreshCw,
  Smartphone,
  Wallet,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import InputError from '@/components/ui/input-error';
import useImports from '@/hooks/use-imports';
import { cn } from '@/lib/utils';
import { AreaOption, PaymentMethod } from '@/types/order';

export interface CheckoutFormValues {
  customer_name: string;
  phone: string;
  areaId: string;
  delivery_address: string;
  payment_method: PaymentMethod;
}

interface CheckoutShippingFormProps {
  formik: FormikProps<CheckoutFormValues>;
  areas: AreaOption[];
  areasIsLoading: boolean;
  areasIsError: boolean;
  areasRefetch: () => void;
}

const PAYMENT_OPTIONS: {
  id: PaymentMethod;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'cash', icon: Banknote },
  { id: 'credit_card', icon: CreditCard },
  { id: 'vodafone_cash', icon: Smartphone },
  { id: 'instapay', icon: Wallet },
];

export function resolveAreaFee(area?: AreaOption | null): number {
  if (!area) return 0;
  const raw = area.delivery_fee ?? area.price ?? area.fee ?? 0;
  const parsed = Number(raw);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
}

export default function CheckoutShippingForm({
  formik,
  areas,
  areasIsLoading,
  areasIsError,
  areasRefetch,
}: CheckoutShippingFormProps) {
  const { tCheckout } = useImports();
  const currency = tCheckout('currency');

  return (
    <div className="space-y-6">
      {/* Delivery Information Card */}
      <Card>
        <CardHeader className="border-b bg-muted/30 pb-4">
          <CardTitle className="flex items-center gap-2 text-lg">
            <MapPin className="text-primary size-5" />
            {tCheckout('shipping.title')}
          </CardTitle>
          <CardDescription>{tCheckout('shipping.description')}</CardDescription>
        </CardHeader>

        <CardContent className="space-y-4 pt-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Customer Name */}
            <div className="space-y-1.5">
              <Label htmlFor="customer_name">{tCheckout('shipping.customerName')} *</Label>
              <Input
                id="customer_name"
                name="customer_name"
                placeholder={tCheckout('shipping.customerNamePlaceholder')}
                value={formik.values.customer_name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.customer_name && formik.errors.customer_name && (
                <InputError message={formik.errors.customer_name} />
              )}
            </div>

            {/* Phone */}
            <div className="space-y-1.5">
              <Label htmlFor="phone">{tCheckout('shipping.phone')} *</Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                dir="ltr"
                placeholder={tCheckout('shipping.phonePlaceholder')}
                value={formik.values.phone}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.phone && formik.errors.phone && (
                <InputError message={formik.errors.phone} />
              )}
            </div>
          </div>

          {/* Delivery Area */}
          <div className="space-y-1.5">
            <Label>{tCheckout('shipping.area')} *</Label>

            {areasIsLoading ? (
              <div className="text-muted-foreground flex h-10 items-center gap-2 rounded-md border px-3 text-sm">
                <Loader2 className="size-4 animate-spin" />
                <span>{tCheckout('shipping.areasLoading')}</span>
              </div>
            ) : areasIsError ? (
              <div className="border-destructive/30 bg-destructive/5 flex items-center justify-between gap-2 rounded-md border px-3 py-2 text-sm">
                <span className="text-destructive flex items-center gap-2">
                  <AlertCircle className="size-4" />
                  {tCheckout('shipping.areasError')}
                </span>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => areasRefetch()}
                >
                  <RefreshCw className="me-1.5 size-3.5" />
                  {tCheckout('shipping.retry')}
                </Button>
              </div>
            ) : (
              <Select
                value={formik.values.areaId}
                onValueChange={(val) => {
                  formik.setFieldValue('areaId', val ?? '');
                  formik.setFieldTouched('areaId', true, false);
                }}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder={tCheckout('shipping.areaPlaceholder')} />
                </SelectTrigger>
                <SelectContent>
                  {areas.length === 0 ? (
                    <div className="text-muted-foreground px-3 py-2 text-xs">
                      {tCheckout('shipping.noAreas')}
                    </div>
                  ) : (
                    areas.map((area) => {
                      const fee = resolveAreaFee(area);
                      return (
                        <SelectItem key={area.id} value={String(area.id)}>
                          <div className="flex w-full items-center justify-between gap-4">
                            <span>{area.name}</span>
                            {fee > 0 && (
                              <span className="text-muted-foreground text-xs" dir="ltr">
                                (+{fee} {currency})
                              </span>
                            )}
                          </div>
                        </SelectItem>
                      );
                    })
                  )}
                </SelectContent>
              </Select>
            )}

            {formik.touched.areaId && formik.errors.areaId && (
              <InputError message={formik.errors.areaId} />
            )}
          </div>

          {/* Delivery Address */}
          <div className="space-y-1.5">
            <Label htmlFor="delivery_address">{tCheckout('shipping.address')} *</Label>
            <Textarea
              id="delivery_address"
              name="delivery_address"
              rows={3}
              placeholder={tCheckout('shipping.addressPlaceholder')}
              value={formik.values.delivery_address}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.delivery_address && formik.errors.delivery_address && (
              <InputError message={formik.errors.delivery_address} />
            )}
          </div>
        </CardContent>
      </Card>

      {/* Payment Method Card */}
      <Card>
        <CardHeader className="border-b bg-muted/30 pb-4">
          <CardTitle className="flex items-center gap-2 text-lg">
            <CreditCard className="text-primary size-5" />
            {tCheckout('payment.title')}
          </CardTitle>
          <CardDescription>{tCheckout('payment.description')}</CardDescription>
        </CardHeader>

        <CardContent className="grid grid-cols-1 gap-3 pt-5 sm:grid-cols-2">
          {PAYMENT_OPTIONS.map(({ id, icon: Icon }) => {
            const selected = formik.values.payment_method === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => formik.setFieldValue('payment_method', id)}
                className={cn(
                  'flex items-start justify-between gap-3 rounded-xl border p-3.5 text-start transition-all',
                  selected
                    ? 'border-primary bg-primary/5 ring-primary/20 ring-2'
                    : 'border-border hover:border-primary/50 hover:bg-muted/40'
                )}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={cn(
                      'mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg',
                      selected ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                    )}
                  >
                    <Icon className="size-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">
                      {tCheckout(`payment.methods.${id}.label`)}
                    </p>
                    <p className="text-muted-foreground mt-0.5 text-xs">
                      {tCheckout(`payment.methods.${id}.description`)}
                    </p>
                  </div>
                </div>

                <span
                  className={cn(
                    'mt-1 flex size-4 shrink-0 items-center justify-center rounded-full border',
                    selected
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-muted-foreground/40'
                  )}
                >
                  {selected && <Check className="size-2.5" />}
                </span>
              </button>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
