'use client';

import React from 'react';
import { StoreIcon, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import useImports from '@/hooks/use-imports';

interface StoresEmptyStateProps {
  hasSearch: boolean;
  onClearSearch: () => void;
  onCreate: () => void;
}

export default function StoresEmptyState({
  hasSearch,
  onClearSearch,
  onCreate,
}: StoresEmptyStateProps) {
  const { tStores } = useImports();

  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed py-16 text-center">
      <div className="bg-muted mb-4 flex size-12 items-center justify-center rounded-full">
        <StoreIcon className="text-muted-foreground size-6" />
      </div>
      <h3 className="text-lg font-semibold">
        {hasSearch ? tStores('empty.searchTitle') : tStores('empty.title')}
      </h3>
      <p className="text-muted-foreground mt-1 max-w-sm text-sm">
        {hasSearch ? tStores('empty.searchDescription') : tStores('empty.description')}
      </p>
      <div className="mt-5">
        {hasSearch ? (
          <Button type="button" variant="outline" onClick={onClearSearch}>
            {tStores('clearSearch')}
          </Button>
        ) : (
          <Button type="button" onClick={onCreate}>
            <Plus className="me-2 size-4" />
            {tStores('dialog.createTitle')}
          </Button>
        )}
      </div>
    </div>
  );
}
