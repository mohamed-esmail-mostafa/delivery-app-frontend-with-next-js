'use client';

import React from 'react';
import { Store, StoreMeta } from '@/types/store';
import StoreCard from './store-card';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import useImports from '@/hooks/use-imports';

interface StoresGridProps {
  stores: Store[];
  meta?: StoreMeta;
  page: number;
  onPageChange: (page: number) => void;
  onEdit: (store: Store) => void;
  onAssignCategories: (store: Store) => void;
}

export default function StoresGrid({
  stores,
  meta,
  page,
  onPageChange,
  onEdit,
  onAssignCategories,
}: StoresGridProps) {
  const { tStores } = useImports();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {stores.map((store) => (
          <StoreCard
            key={store.id}
            store={store}
            onEdit={onEdit}
            onAssignCategories={onAssignCategories}
          />
        ))}
      </div>

      {meta && meta.last_page > 1 && (
        <div className="flex flex-col items-center justify-between gap-3 border-t pt-4 sm:flex-row">
          <p className="text-muted-foreground text-sm">
            {tStores('pagination.showing', {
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
              {tStores('pagination.previous')}
            </Button>

            <span className="text-sm font-medium">
              {tStores('pagination.pageOf', {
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
              {tStores('pagination.next')}
              <ChevronRight className="ms-1 size-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
