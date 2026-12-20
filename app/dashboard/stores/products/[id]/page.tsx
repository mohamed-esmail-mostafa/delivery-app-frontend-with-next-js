'use client'
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import useImports from '@/hooks/use-imports';
import { api } from '@/lib/axios';
import { Category } from '@/types/category';
import { StoreAttribute } from '@/types/product';
import { useQuery } from '@tanstack/react-query';
import { CheckCheck, Trash2 } from 'lucide-react';
import { useParams } from 'next/navigation';
import React from 'react'

export default function page() {
  const { tStores } = useImports()
  const { id } = useParams<{ id: string }>();

  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ['store-categories', id],
    enabled: Boolean(id),
    queryFn: () =>
      api.get(`/stores/${id}/categories`).then((res) => res.data?.data ?? []),
  });

  const { data: attributes = [] } = useQuery<StoreAttribute[]>({
    queryKey: ['attributes'],
    queryFn: () => api.get('/attributes').then((res) => res.data ?? []),
  });
  return (
    <div>


czxcxcxcxc



     
    </div>
  )
}
