'use client';

import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import useImports from '@/hooks/use-imports';
import { Product, ProductMeta } from '@/types/product';
import ProductCard from './product-card';

interface ProductsGridProps {
  products: Product[];
  storeId: number;
  meta?: ProductMeta;
  page: number;
  onPageChange: (page: number) => void;
  onEdit: (product: Product) => void;
}

export default function ProductsGrid({
  products,
  storeId,
  meta,
  page,
  onPageChange,
  onEdit,
}: ProductsGridProps) {
  const { tStores } = useImports();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            storeId={storeId}
            onEdit={onEdit}
          />
        ))}
      </div>

      {meta && meta.last_page > 1 && (
        <div className="flex flex-col items-center justify-between gap-3 border-t pt-4 sm:flex-row">
          <p className="text-muted-foreground text-sm">
            {tStores('products.pagination.showing', {
              from: meta.from,
              to: meta.to,
              total: meta.total,
            })}
          </p>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={!meta.has_previous_page}
              onClick={() => onPageChange(page - 1)}
            >
              <ChevronLeft className="me-1 size-4" />
              {tStores('products.pagination.previous')}
            </Button>

            <span className="text-sm font-medium">
              {tStores('products.pagination.pageOf', {
                current: meta.current_page,
                last: meta.last_page,
              })}
            </span>

            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={!meta.has_next_page}
              onClick={() => onPageChange(page + 1)}
            >
              {tStores('products.pagination.next')}
              <ChevronRight className="ms-1 size-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
