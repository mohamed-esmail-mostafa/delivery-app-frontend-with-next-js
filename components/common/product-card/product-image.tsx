'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag, Sparkles, Tag } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import useImports from '@/hooks/use-imports';
import { Product } from '@/types/product';

interface ProductImageProps {
  product: Product;
}

export default function ProductImage({ product }: ProductImageProps) {
  const { tProducts } = useImports();
  const categoryName = product.storeCategory?.name || product.category?.name;

  return (
    <Link
      href={`/products/${product.slug}`}
      className="bg-muted relative block aspect-[4/3] w-full overflow-hidden"
    >
      {product.image ? (
        <Image
          src={product.image}
          alt={product.name}
          fill
          unoptimized
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
      ) : (
        <div className="from-muted to-muted/60 flex h-full w-full items-center justify-center bg-gradient-to-br">
          <ShoppingBag className="text-muted-foreground/50 size-11 transition-transform duration-300 group-hover:scale-110" />
        </div>
      )}

      {/* Top Badges */}
      <div className="absolute inset-x-2.5 top-2.5 flex items-start justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {product.isFeatured && (
            <Badge className="gap-1 rounded-full px-2.5 py-0.5 text-[11px] shadow-sm">
              <Sparkles className="size-3" />
              {tProducts('featured')}
            </Badge>
          )}
          {product.on_sale && product.sale_price != null && (
            <Badge
              variant="destructive"
              className="gap-1 rounded-full px-2.5 py-0.5 text-[11px] shadow-sm"
            >
              <Tag className="size-3" />
              {tProducts('onSale')}
            </Badge>
          )}
        </div>
      </div>

      {/* Category Pill */}
      {categoryName && (
        <span className="bg-background/90 text-foreground absolute start-2.5 bottom-2.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium shadow-xs backdrop-blur-sm">
          {categoryName}
        </span>
      )}
    </Link>
  );
}
