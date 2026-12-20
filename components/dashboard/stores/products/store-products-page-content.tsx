'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import { AlertCircle, Package, Plus, RefreshCw, Search, X } from 'lucide-react';
import PageHeader from '@/components/ui/page-header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import useImports from '@/hooks/use-imports';
import useStoreCategories from '@/hooks/stores/use-store-categories';
import useAttributes from '@/hooks/attributes/use-attributes';
import useStoreProducts from '@/hooks/products/use-store-products';
import { Product, StoreAttribute } from '@/types/product';
import ProductsGrid from './products-grid';
import ProductFormDialog from './product-form-dialog';

export default function StoreProductsPageContent() {
  const { id } = useParams<{ id: string }>();
  const storeId = Number(id);
  const { tStores } = useImports();

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [productEditing, setProductEditing] = useState<Product | null>(null);

  const { data: categories = [] } = useStoreCategories(storeId);
  const { data: attributesRaw = [] } = useAttributes();
  const attributes: StoreAttribute[] = Array.isArray(attributesRaw)
    ? attributesRaw
    : (attributesRaw?.data ?? []);

  const {
    data: productsResponse,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useStoreProducts({ storeId, page, limit: 12, search });

  const products = productsResponse?.data ?? [];
  const meta = productsResponse?.meta;

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handleCreateClick = () => {
    setProductEditing(null);
    setDialogOpen(true);
  };

  const handleEditProduct = (product: Product) => {
    setProductEditing(product);
    setDialogOpen(true);
  };

  const handleDialogOpenChange = (open: boolean) => {
    setDialogOpen(open);
    if (!open) {
      setProductEditing(null);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        icon={<Package />}
        title={tStores('products.title')}
        subtitle={tStores('products.subtitle')}
      >
        <Button onClick={handleCreateClick}>
          <Plus className="me-2 size-4" />
          {tStores('products.addProduct')}
        </Button>
      </PageHeader>

      {/* Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search className="text-muted-foreground absolute start-3 top-1/2 size-4 -translate-y-1/2" />
          <Input
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder={tStores('products.searchPlaceholder')}
            className="ps-9 pe-9"
          />
          {search && (
            <button
              type="button"
              onClick={() => handleSearchChange('')}
              aria-label={tStores('products.clearSearch')}
              className="text-muted-foreground hover:text-foreground absolute end-3 top-1/2 -translate-y-1/2"
            >
              <X className="size-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-3">
          {typeof meta?.total === 'number' && (
            <span className="text-muted-foreground text-sm">
              {tStores('products.totalCount', { count: meta.total })}
            </span>
          )}
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => refetch()}
            disabled={isFetching}
          >
            <RefreshCw className={`me-2 size-4 ${isFetching ? 'animate-spin' : ''}`} />
            {tStores('products.refresh')}
          </Button>
        </div>
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <Card key={i} className="overflow-hidden gap-0 p-0">
              <div className="bg-muted h-44 w-full animate-pulse" />
              <CardContent className="space-y-3 p-4">
                <div className="bg-muted h-5 w-3/4 animate-pulse rounded" />
                <div className="bg-muted h-4 w-full animate-pulse rounded" />
                <div className="bg-muted h-4 w-1/2 animate-pulse rounded" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : isError ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed py-16 text-center">
          <AlertCircle className="text-destructive mb-3 size-8" />
          <p className="text-sm font-medium">{tStores('products.errorLoading')}</p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="mt-4"
            onClick={() => refetch()}
          >
            {tStores('products.retry')}
          </Button>
        </div>
      ) : products.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed py-16 text-center">
          <div className="bg-muted mb-4 flex size-12 items-center justify-center rounded-full">
            <Package className="text-muted-foreground size-6" />
          </div>
          <h3 className="text-lg font-semibold">
            {search.trim()
              ? tStores('products.empty.searchTitle')
              : tStores('products.empty.title')}
          </h3>
          <p className="text-muted-foreground mt-1 max-w-sm text-sm">
            {search.trim()
              ? tStores('products.empty.searchDescription')
              : tStores('products.empty.description')}
          </p>
          <div className="mt-5">
            {search.trim() ? (
              <Button type="button" variant="outline" onClick={() => handleSearchChange('')}>
                {tStores('products.clearSearch')}
              </Button>
            ) : (
              <Button type="button" onClick={handleCreateClick}>
                <Plus className="me-2 size-4" />
                {tStores('products.addProduct')}
              </Button>
            )}
          </div>
        </div>
      ) : (
        <ProductsGrid
          products={products}
          storeId={storeId}
          meta={meta}
          page={page}
          onPageChange={setPage}
          onEdit={handleEditProduct}
        />
      )}

      <ProductFormDialog
        open={dialogOpen}
        onOpenChange={handleDialogOpenChange}
        storeId={storeId}
        categories={categories}
        attributes={attributes}
        productEditing={productEditing}
      />
    </div>
  );
}
