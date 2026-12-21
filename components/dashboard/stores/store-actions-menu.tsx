import React from 'react'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Star, MapPin, Phone, Edit2Icon, Tags, DotIcon, OptionIcon, EllipsisVertical, Trash2, PlusCircleIcon, PlusIcon } from 'lucide-react';
import { Store } from '@/types/store';
import useImports from '@/hooks/use-imports';
import { useRouter } from 'next/navigation';

interface ActionsProps {
  store: Store;
  onEdit: (store: Store) => void;
  onAssignCategories: (store: Store) => void;
}

export default function StoreActionsMenu({ onEdit, onAssignCategories, store }: ActionsProps) {
  const { tc, tStores } = useImports();
  const router = useRouter()
  return (
    <div className=''>
      <DropdownMenu>
        <DropdownMenuTrigger className="bg-gray-200 rounded-full p-1"><EllipsisVertical size={20} /></DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onClick={() => router.push(`/dashboard/stores/update/${store?.slug}`)}> <Edit2Icon className="me-1.5 size-3.5" /> {tc('edit')} </DropdownMenuItem>
          <DropdownMenuItem onClick={() => router.push(`/dashboard/stores/products/${store?.id}`)}> <Edit2Icon className="me-1.5 size-3.5" /> {tStores('actions.showAllProducts')} </DropdownMenuItem>

          {/* <DropdownMenuItem
            onClick={() =>
              router.push(
                `/dashboard/stores/update/?data=${encodeURIComponent(
                  JSON.stringify(store)
                )}`
              )
            }
          >
            <Edit2Icon className="me-1.5 size-3.5" />
            {tc("edit")}
          </DropdownMenuItem> */}
          <DropdownMenuItem onClick={() => onAssignCategories(store)} > <Tags className="me-1.5 size-3.5" /> {tStores('actions.assignCategories')} </DropdownMenuItem>
          <DropdownMenuItem onClick={() => onAssignCategories(store)} > <Trash2 className="me-1.5 size-3.5" /> {tc('delete')} </DropdownMenuItem>
          <DropdownMenuItem onClick={() => router.push(`/dashboard/stores/products/create/${store?.id}`)} > <PlusIcon className="me-1.5 size-3.5" /> {tStores('actions.add-product')} </DropdownMenuItem>
          <DropdownMenuItem onClick={() => router.push(`/dashboard/stores/ai-menu/${store?.id}`)} > <PlusCircleIcon className="me-1.5 size-3.5" /> {tStores('actions.add-bulk-products')} </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
