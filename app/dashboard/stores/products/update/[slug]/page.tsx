'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { AlertCircle, ArrowLeft, Loader2, Package } from 'lucide-react';
import PageHeader from '@/components/ui/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import ProductForm from '@/components/dashboard/stores/products/product-form';
import useGetProduct from '@/hooks/products/use-get-product';
import useImports from '@/hooks/use-imports';

export default function UpdateProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const { tStores } = useImports();
  const { data: product, isError, isLoading, refetch } = useGetProduct(slug);

  return (
    <div className="space-y-6">
      <PageHeader
        icon={<Package />}
        title={tStores('products.dialog.editTitle')}
        subtitle={tStores('products.dialog.editDescription')}
      >
        {product?.storeId && (
          <Link href={`/dashboard/stores/products/${product.storeId}`}>
            <Button type="button" variant="outline">
              <ArrowLeft className="me-2 size-4" />
              {tStores('products.form.backToProducts')}
            </Button>
          </Link>
        )}
      </PageHeader>

      {isLoading ? (
        <Card>
          <CardContent className="flex items-center justify-center py-16">
            <Loader2 className="text-muted-foreground size-7 animate-spin" />
          </CardContent>
        </Card>
      ) : isError || !product ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <AlertCircle className="text-destructive mb-3 size-8" />
            <p className="text-sm font-medium">{tStores('products.form.loadProductError')}</p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="mt-4"
              onClick={() => refetch()}
            >
              {tStores('products.retry')}
            </Button>
          </CardContent>
        </Card>
      ) : (
        <ProductForm storeId={product.storeId} productEditing={product} />
      )}
    </div>
  );
}
