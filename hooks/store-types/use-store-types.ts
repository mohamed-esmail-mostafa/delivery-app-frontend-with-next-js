import { api } from '@/lib/axios'
import { StoreType } from '@/types/store-type'
import { useQuery } from '@tanstack/react-query'
import React from 'react'

export default function useStoreTypes() {
      const { data = [], isLoading, error, refetch } = useQuery<StoreType[]>({
        queryKey: ["store-types"],
        queryFn: () => api.get(`/store-types`).then((res) => res.data?.data ?? []),
      })
  return {
     data , 
     isLoading, 
     error, 
     refetch
  }
}
