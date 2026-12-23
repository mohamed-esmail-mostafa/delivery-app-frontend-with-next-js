'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import useImports from '@/hooks/use-imports';

export default function CartEmptyState() {
  const { tCart, isArabic } = useImports();

  return (
    <Card className="border-dashed">
      <CardContent className="flex flex-col items-center justify-center px-6 py-16 text-center">
        <div className="bg-primary/10 text-primary mb-4 flex size-16 items-center justify-center rounded-full">
          <ShoppingBag className="size-8" />
        </div>

        <h2 className="text-xl font-semibold tracking-tight">{tCart('empty.title')}</h2>
        <p className="text-muted-foreground mt-2 max-w-md text-sm leading-relaxed">
          {tCart('empty.description')}
        </p>

        <Link href="/" className="mt-6">
          <Button size="lg" className="gap-2 rounded-xl">
            <span>{tCart('empty.cta')}</span>
            <ArrowRight className={`size-4 ${isArabic ? 'rotate-180' : ''}`} />
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
