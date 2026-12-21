'use client';

import React from 'react';
import useImports from '@/hooks/use-imports';
import { Product } from '@/types/product';

interface ProductPriceProps {
  product: Product;
}

export default function ProductPrice({ product }: ProductPriceProps) {
  const { tProducts } = useImports();
  const currency = tProducts('currency');

  const variantPrices = (product.attributes ?? [])
    .flatMap((attr) => attr.values ?? [])
    .map((v) => Number(v.price))
    .filter((p) => Number.isFinite(p) && p >= 0)
    .sort((a, b) => a - b);

  const isVariableWithPrices =
    product.product_type === 'variable' && variantPrices.length > 0;

  return (
    <div className="flex items-center justify-between gap-2 pt-1">
      <div className="flex items-baseline gap-1.5">
        {isVariableWithPrices ? (
          <span className="text-primary text-sm font-bold sm:text-base">
            {tProducts('fromPrice', { price: `${variantPrices[0]} ${currency}` })}
          </span>
        ) : product.on_sale && product.sale_price != null ? (
          <>
            <span className="text-primary text-sm font-bold sm:text-base" dir="ltr">
              {product.sale_price} {currency}
            </span>
            {product.price != null && (
              <span className="text-muted-foreground text-xs line-through" dir="ltr">
                {product.price}
              </span>
            )}
          </>
        ) : (
          <span className="text-primary text-sm font-bold sm:text-base" dir="ltr">
            {product.price ?? 0} {currency}
          </span>
        )}
      </div>

      <span
        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${
          product.isAvailable
            ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
            : 'bg-muted text-muted-foreground'
        }`}
      >
        <span
          className={`size-1.5 rounded-full ${
            product.isAvailable ? 'bg-emerald-500' : 'bg-muted-foreground'
          }`}
        />
        {product.isAvailable ? tProducts('available') : tProducts('unavailable')}
      </span>
    </div>
  );
}
