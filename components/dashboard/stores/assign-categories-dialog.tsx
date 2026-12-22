'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from '@/components/ui/toast';
import useImports from '@/hooks/use-imports';
import useStoreCategories from '@/hooks/stores/use-store-categories';
import useAssignStoreCategories from '@/hooks/stores/use-assign-store-categories';
import { Category } from '@/types/category';
import { Store } from '@/types/store';
import { Loader2, Search, Tags } from 'lucide-react';

interface AssignCategoriesDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  store: Store | null;
  categories: Category[];
}

export default function AssignCategoriesDialog({
  open,
  onOpenChange,
  store,
  categories,
}: AssignCategoriesDialogProps) {
  const { tStores, tc } = useImports();
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [search, setSearch] = useState('');

  const { data: assignedCategories, isLoading: isLoadingAssigned } = useStoreCategories(
    open ? store?.id : null
  );
  const assignMutation = useAssignStoreCategories();

  useEffect(() => {
    if (!open) {
      setSearch('');
      return;
    }
    if (assignedCategories) {
      setSelectedIds(assignedCategories.map((c) => c.id));
    }
  }, [open, assignedCategories]);

  const filteredCategories = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return categories;
    return categories.filter((c) => c.name.toLowerCase().includes(q));
  }, [categories, search]);

  const toggleCategory = (categoryId: number) => {
    setSelectedIds((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const handleSave = async () => {
    if (!store) return;

    try {
      await assignMutation.mutateAsync({
        storeId: store.id,
        categoryIds: selectedIds,
      });
      toast.add({
        title: tStores('assignCategories.success'),
        type: 'success',
      });
      onOpenChange(false);
    } catch(error) {
      console.log("Error assign category",error)
      toast.add({
        title: tStores('assignCategories.error'),
        type: 'error',
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader className='mb-5 mt-5'>
          <DialogTitle className="flex items-center gap-2">
            <Tags className="size-5" />
            {tStores('assignCategories.title')}
          </DialogTitle>
          <DialogDescription>
            {tStores('assignCategories.description', { name: store?.name ?? '' })}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="relative">
            <Search className="text-muted-foreground absolute start-3 top-1/2 size-4 -translate-y-1/2" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={tStores('assignCategories.searchPlaceholder')}
              className="ps-9"
            />
          </div>

          {isLoadingAssigned ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="text-muted-foreground size-6 animate-spin" />
            </div>
          ) : filteredCategories.length === 0 ? (
            <div className="text-muted-foreground py-8 text-center text-sm">
              {tStores('assignCategories.empty')}
            </div>
          ) : (
            <div className="max-h-72 space-y-2 overflow-y-auto pe-1">
              {filteredCategories.map((category) => {
                const checked = selectedIds.includes(category.id);
                return (
                  <label
                    key={category.id}
                    className="hover:bg-accent/50 flex cursor-pointer items-center justify-between rounded-lg border p-3 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Checkbox
                        checked={checked}
                        onCheckedChange={() => toggleCategory(category.id)}
                      />
                      {category.image ? (
                        <img
                          src={category.image}
                          alt={category.name}
                          className="size-8 rounded object-cover"
                        />
                      ) : null}
                      <span className="text-sm font-medium">{category.name}</span>
                    </div>
                  </label>
                );
              })}
            </div>
          )}

          <div className="text-muted-foreground text-xs">
            {tStores('assignCategories.selectedCount', { count: selectedIds.length })}
          </div>
        </div>

        <DialogFooter className="gap-2 sm:gap-0">
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            {tc('cancel')}
          </Button>
          <Button
            type="button"
            onClick={handleSave}
            disabled={assignMutation.isPending || isLoadingAssigned}
          >
            {assignMutation.isPending && <Loader2 className="me-2 size-4 animate-spin" />}
            {tStores('assignCategories.saveButton')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
