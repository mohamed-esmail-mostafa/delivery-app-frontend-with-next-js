'use client';

import React from 'react';
import Link from 'next/link';
import { Layers } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import useImports from '@/hooks/use-imports';
import { Product } from '@/types/product';

interface ProductTitleProps {
  product: Product;
}

export default function ProductTitle({ product }: ProductTitleProps) {
  const { tProducts } = useImports();
  const totalOptions = (product.attributes ?? []).reduce(
    (sum, attr) => sum + (attr.values?.length ?? 0),
    0
  );

  return (
    <div className="flex items-start justify-between gap-2">
      <Link
        href={`/products/${product.slug}`}
        className="hover:text-primary line-clamp-1 text-sm font-semibold tracking-tight transition-colors sm:text-base"
        title={product.name}
      >
        {product.name}
      </Link>

      {product.product_type === 'variable' && totalOptions > 0 && (
        <Badge variant="secondary" className="shrink-0 gap-1 px-1.5 py-0 text-[10px] font-medium">
          <Layers className="size-2.5" />
          {tProducts('optionsCount', { count: totalOptions })}
        </Badge>
      )}
    </div>
  );
}
