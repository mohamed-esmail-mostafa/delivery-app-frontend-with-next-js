'use client';

import React from 'react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Product } from '@/types/product';
import AddToCartButton from '@/components/cart/add-to-cart-button';
import ProductImage from './product-card/product-image';
import ProductTitle from './product-card/product-title';
import ProductDescription from './product-card/product-description';
import ProductPrice from './product-card/product-price';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="group flex h-full flex-col justify-between gap-0 overflow-hidden rounded-2xl border bg-card p-0 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div>
        <ProductImage product={product} />

        <CardContent className="space-y-2 p-3.5 sm:p-4">
          <ProductTitle product={product} />
          <ProductDescription description={product.description} />
          <ProductPrice product={product} />
        </CardContent>
      </div>

      <CardFooter className="border-t/50 px-3.5 pt-2 pb-3.5 sm:px-4 sm:pb-4">
        <AddToCartButton product={product} />
      </CardFooter>
    </Card>
  );
}
