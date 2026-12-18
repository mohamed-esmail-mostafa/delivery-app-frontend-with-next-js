'use client';

import React from 'react';
import { Store } from '@/types/store';
import { Card, CardAction, CardContent, CardDescription, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, MapPin, Phone, Edit2Icon, Tags, DotIcon, OptionIcon, EllipsisVertical, Trash2, PlusCircleIcon, PlusIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import useImports from '@/hooks/use-imports';
import StoreActionsMenu from './store-actions-menu';

interface StoreCardProps {
  store: Store;
  onEdit: (store: Store) => void;
  onAssignCategories: (store: Store) => void;
}

export default function StoreCard({ store, onEdit, onAssignCategories }: StoreCardProps) {
  const { tc, tStores } = useImports();

  return (
    <Card className="group flex flex-col justify-between gap-0 overflow-hidden p-0 transition-all hover:-translate-y-1 hover:shadow-lg">
      <div>
        <div className="bg-muted relative h-44 w-full overflow-hidden">
          {store.logo ? (
            <img
              src={store.logo}
              alt={store.name}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="text-muted-foreground flex h-full items-center justify-center text-sm">
              {tStores('card.noImage')}
            </div>
          )}

          {store.isFeatured && (
            <Badge className="absolute start-3 top-3">{tStores('card.featured')}</Badge>
          )}

          <Badge
            variant={store.isActive ? 'default' : 'secondary'}
            className="absolute end-3 top-3"
          >
            {store.isActive ? tStores('card.active') : tStores('card.inactive')}
          </Badge>

         
        </div>

        <CardContent className="space-y-2 p-4">
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="line-clamp-1 text-base">{store.name}</CardTitle>
            <div className="flex shrink-0 items-center gap-1 text-sm">
              <Star className="size-4 fill-amber-400 text-amber-400" />
              <span className="font-medium">{store.rating ?? 0}</span>
            </div>
          </div>

          <CardDescription className="line-clamp-1 text-xs">{store.slug}</CardDescription>

          {store.address && (
            <div className="text-muted-foreground flex items-center gap-2 text-xs">
              <MapPin className="size-3.5 shrink-0" />
              <span className="truncate">{store.address}</span>
            </div>
          )}

          {store.phone && (
            <div className="text-muted-foreground flex items-center gap-2 text-xs">
              <Phone className="size-3.5 shrink-0" />
              <span dir="ltr">{store.phone}</span>
            </div>
          )}
        </CardContent>
      </div>

      <CardAction className="flex w-full items-center gap-2 border-t p-3">
         <StoreActionsMenu onEdit={onEdit} onAssignCategories={onAssignCategories} store={store} />
        {/* <Button
          type="button"
          variant="outline"
          size="sm"
          className="flex-1"
          onClick={() => onEdit(store)}
        >
          <Edit2Icon className="me-1.5 size-3.5" />
          {tc('edit')}
        </Button> */}
        <Button
          type="button"
          variant="secondary"
          size="sm"
          className="flex-1"
          onClick={() => onAssignCategories(store)}
        >
          <Tags className="me-1.5 size-3.5" />
          {tStores('actions.assignCategories')}
        </Button>
      </CardAction>
    </Card>
  );
}
