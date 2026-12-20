'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, PackagePlus } from 'lucide-react';
import PageHeader from '@/components/ui/page-header';
import { Button } from '@/components/ui/button';
import ProductForm from '@/components/dashboard/stores/products/product-form';
import useImports from '@/hooks/use-imports';

export default function CreateProductPage() {
  const { id } = useParams<{ id: string }>();
  const storeId = Number(id);
  const { tStores } = useImports();

  return (
    <div className="space-y-6">
      <PageHeader
        icon={<PackagePlus />}
        title={tStores('products.dialog.createTitle')}
        subtitle={tStores('products.dialog.createDescription')}
      >
        <Link href={`/dashboard/stores/products/${storeId}`}>
          <Button type="button" variant="outline">
            <ArrowLeft className="me-2 size-4" />
            {tStores('products.form.backToProducts')}
          </Button>
        </Link>
      </PageHeader>

      <ProductForm storeId={storeId} />
    </div>
  );
}
