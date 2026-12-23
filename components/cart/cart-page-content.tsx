'use client';

import React from 'react';
import { ShoppingCart } from 'lucide-react';
import HomeHeader from '@/components/home/home-header';
import BottomNavigation from '@/components/common/bottom-navigation/bottom-navigation';
import CartList from '@/components/cart/cart-list';
import CartSummary from '@/components/cart/cart-summary';
import useImports from '@/hooks/use-imports';

export default function CartPageContent() {
  const { tCart } = useImports();

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <HomeHeader />

      <main className="mx-auto w-full max-w-7xl px-4 py-6 pb-24 md:px-6 md:py-10 md:pb-12">
        <div className="mb-8 flex items-center gap-3">
          <div className="bg-primary/10 text-primary flex size-11 items-center justify-center rounded-2xl">
            <ShoppingCart className="size-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {tCart('title')}
            </h1>
            <p className="text-muted-foreground text-sm">{tCart('subtitle')}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3 lg:gap-8">
          <div className="lg:col-span-2">
            <CartList />
          </div>

          <div>
            <CartSummary />
          </div>
        </div>
      </main>

      <BottomNavigation />
    </div>
  );
}
