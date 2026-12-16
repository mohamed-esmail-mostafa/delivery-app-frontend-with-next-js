'use client';

import React from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { RefreshCw, Search, X } from 'lucide-react';
import useImports from '@/hooks/use-imports';

interface StoresToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;
  total?: number;
  isFetching?: boolean;
  onRefresh: () => void;
}

export default function StoresToolbar({
  search,
  onSearchChange,
  total,
  isFetching,
  onRefresh,
}: StoresToolbarProps) {
  const { tStores } = useImports();

  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full sm:max-w-sm">
        <Search className="text-muted-foreground absolute start-3 top-1/2 size-4 -translate-y-1/2" />
        <Input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={tStores('searchPlaceholder')}
          className="ps-9 pe-9"
        />
        {search && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            aria-label={tStores('clearSearch')}
            className="text-muted-foreground hover:text-foreground absolute end-3 top-1/2 -translate-y-1/2"
          >
            <X className="size-4" />
          </button>
        )}
      </div>

      <div className="flex items-center gap-3">
        {typeof total === 'number' && (
          <span className="text-muted-foreground text-sm">
            {tStores('totalCount', { count: total })}
          </span>
        )}
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onRefresh}
          disabled={isFetching}
        >
          <RefreshCw className={`me-2 size-4 ${isFetching ? 'animate-spin' : ''}`} />
          {tStores('refresh')}
        </Button>
      </div>
    </div>
  );
}
