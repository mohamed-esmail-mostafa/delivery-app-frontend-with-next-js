'use client';

import React from 'react';
import { Edit2Icon, Layers, Star, CheckCircle2, XCircle } from 'lucide-react';
import { Card, CardAction, CardContent, CardDescription, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/toast';
import useImports from '@/hooks/use-imports';
import useToggleProductStatus, { ProductToggleField } from '@/hooks/products/use-toggle-product-status';
import { Product } from '@/types/product';
import Link from 'next/link';

interface ProductCardProps {
  product: Product;
  storeId: number;

}

export default function ProductCard({ product, storeId }: ProductCardProps) {
  const { tStores } = useImports();
  const toggleMutation = useToggleProductStatus(storeId);

  const handleToggle = async (field: ProductToggleField) => {
    try {
      await toggleMutation.mutateAsync({ id: product.id, field });
      toast.add({
        title: tStores('products.card.toggleSuccess'),
        type: 'success',
      });
    } catch {
      toast.add({
        title: tStores('products.card.toggleError'),
        type: 'error',
      });
    }
  };

  const totalOptions = (product.attributes ?? []).reduce(
    (sum, attr) => sum + (attr.values?.length ?? 0),
    0
  );

  const minVariantPrice = (product.attributes ?? [])
    .flatMap((attr) => attr.values ?? [])
    .map((v) => Number(v.price))
    .filter((p) => Number.isFinite(p) && p > 0)
    .sort((a, b) => a - b)[0];

  return (
    <Card className="group flex flex-col justify-between gap-0 overflow-hidden p-0 transition-all hover:-translate-y-1 hover:shadow-lg">
      <div>
        <div className="bg-muted relative h-44 w-full overflow-hidden">
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="text-muted-foreground flex h-full items-center justify-center text-sm">
              {tStores('products.card.noImage')}
            </div>
          )}

          {product.isFeatured && (
            <Badge className="absolute start-3 top-3 gap-1">
              <Star className="size-3 fill-current" />
              {tStores('products.card.featured')}
            </Badge>
          )}

          <Badge
            variant={product.isActive ? 'default' : 'secondary'}
            className="absolute end-3 top-3"
          >
            {product.isActive ? tStores('products.card.active') : tStores('products.card.inactive')}
          </Badge>
        </div>

        <CardContent className="space-y-2.5 p-4">
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="line-clamp-1 text-base">{product.name}</CardTitle>
            {product.category?.name && (
              <Badge variant="outline" className="shrink-0 text-[11px]">
                {product.category.name}
              </Badge>
            )}
          </div>

          {product.description && (
            <CardDescription className="line-clamp-2 text-xs">
              {product.description}
            </CardDescription>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            {product.price !== null && product.price !== undefined ? (
              <span className="text-primary text-sm font-bold" dir="ltr">
                {product.price}
              </span>
            ) : minVariantPrice !== undefined ? (
              <span className="text-primary text-sm font-bold">
                {tStores('products.card.fromPrice', { price: minVariantPrice })}
              </span>
            ) : null}

            {totalOptions > 0 && (
              <span className="text-muted-foreground flex items-center gap-1 text-xs">
                <Layers className="size-3.5" />
                {tStores('products.card.optionsCount', { count: totalOptions })}
              </span>
            )}
          </div>
        </CardContent>
      </div>

      <CardAction className="flex w-full flex-col gap-2 border-t p-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <Button
            type="button"
            variant={product.isAvailable ? 'secondary' : 'outline'}
            size="sm"
            className="h-7 flex-1 text-xs"
            disabled={toggleMutation.isPending}
            onClick={() => handleToggle('available')}
          >
            {product.isAvailable ? (
              <CheckCircle2 className="me-1 size-3 text-emerald-500" />
            ) : (
              <XCircle className="me-1 size-3 text-muted-foreground" />
            )}
            {product.isAvailable
              ? tStores('products.card.available')
              : tStores('products.card.unavailable')}
          </Button>

          <Button
            type="button"
            variant={product.isFeatured ? 'default' : 'outline'}
            size="sm"
            className="h-7 px-2.5 text-xs"
            disabled={toggleMutation.isPending}
            onClick={() => handleToggle('featured')}
            title={tStores('products.card.featured')}
          >
            <Star className={`size-3.5 ${product.isFeatured ? 'fill-current' : ''}`} />
          </Button>

          <Button
            type="button"
            variant={product.isActive ? 'outline' : 'secondary'}
            size="sm"
            className="h-7 px-2.5 text-xs"
            disabled={toggleMutation.isPending}
            onClick={() => handleToggle('active')}
          >
            {product.isActive ? tStores('products.card.active') : tStores('products.card.inactive')}
          </Button>
        </div>

        <Link href={`/dashboard/stores/products/update/${product?.slug}`}>

          <Button
            type="button"
            variant="outline"
            size="sm"
            className="w-full"
          // onClick={() => onEdit(product)}
          >
            <Edit2Icon className="me-1.5 size-3.5" />
            {tStores('products.card.edit')}
          </Button>

        </Link>
      </CardAction>
    </Card>
  );
}
