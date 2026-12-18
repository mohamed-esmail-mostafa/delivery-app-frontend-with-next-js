'use client';

import React, { useState } from 'react';
import { StoreIcon, Plus, AlertCircle } from 'lucide-react';
import PageHeader from '@/components/ui/page-header';
import { Button } from '@/components/ui/button';
import useStoreTypes from '@/hooks/store-types/use-store-types';
import useCategories from '@/hooks/categories/use-categories';
import usePlaces from '@/hooks/places/use-places';
import useStores from '@/hooks/stores/use-stores';
import useImports from '@/hooks/use-imports';
import { Store } from '@/types/store';
import StoreDialog from './store-dialog';
import StoresGrid from './stores-grid';
import StoresToolbar from './stores-toolbar';
import StoresEmptyState from './stores-empty-state';
import StoresLoadingSkeleton from './stores-loading-skeleton';
import AssignCategoriesDialog from './assign-categories-dialog';
import Link from 'next/link';

export default function StoresPageContent() {
  const { tStores } = useImports();

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [storeEditing, setStoreEditing] = useState<Store | null>(null);
  const [assignDialogOpen, setAssignDialogOpen] = useState(false);
  const [storeForCategories, setStoreForCategories] = useState<Store | null>(null);

  const { data: categories = [] } = useCategories();
  const { data: places = [] } = usePlaces();
  const { data: storeTypes = [] } = useStoreTypes();

  const {
    data: storesResponse,
    isLoading: isLoadingStores,
    isError: isErrorStores,
    isFetching: isFetchingStores,
    refetch: refetchStores,
  } = useStores({ page, limit: 10, search });

  const stores = storesResponse?.data ?? [];
  const meta = storesResponse?.meta;

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handleCreateClick = () => {
    setStoreEditing(null);
    setDialogOpen(true);
  };

  const handleEditStore = (store: Store) => {
    setStoreEditing(store);
    setDialogOpen(true);
  };

  const handleDialogOpenChange = (open: boolean) => {
    setDialogOpen(open);
    if (!open) {
      setStoreEditing(null);
    }
  };

  const handleAssignCategories = (store: Store) => {
    setStoreForCategories(store);
    setAssignDialogOpen(true);
  };

  const handleAssignDialogOpenChange = (open: boolean) => {
    setAssignDialogOpen(open);
    if (!open) {
      setStoreForCategories(null);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        icon={<StoreIcon />}
        title={tStores('title')}
        subtitle={tStores('subtitle')}
      >
       
        <Link href="/dashboard/stores/create">
         <Button >
          <Plus className="me-2 size-4" />
          {tStores('dialog.createTitle')}
        </Button></Link>
      </PageHeader>

      <StoresToolbar
        search={search}
        onSearchChange={handleSearchChange}
        total={meta?.total}
        isFetching={isFetchingStores}
        onRefresh={() => refetchStores()}
      />

      {isLoadingStores ? (
        <StoresLoadingSkeleton />
      ) : isErrorStores ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed py-16 text-center">
          <AlertCircle className="text-destructive mb-3 size-8" />
          <p className="text-sm font-medium">{tStores('errorLoading')}</p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="mt-4"
            onClick={() => refetchStores()}
          >
            {tStores('retry')}
          </Button>
        </div>
      ) : stores.length === 0 ? (
        <StoresEmptyState
          hasSearch={Boolean(search.trim())}
          onClearSearch={() => handleSearchChange('')}
          onCreate={handleCreateClick}
        />
      ) : (
        <StoresGrid
          stores={stores}
          meta={meta}
          page={page}
          onPageChange={setPage}
          onEdit={handleEditStore}
          onAssignCategories={handleAssignCategories}
        />
      )}

      <StoreDialog
        open={dialogOpen}
        setDialogOpen={handleDialogOpenChange}
        categories={categories}
        places={places}
        storeTypes={storeTypes}
        storeEditing={storeEditing}
      />

      <AssignCategoriesDialog
        open={assignDialogOpen}
        onOpenChange={handleAssignDialogOpenChange}
        store={storeForCategories}
        categories={categories}
      />
    </div>
  );
}
