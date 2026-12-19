import { api } from '@/lib/axios'
import { Banner } from '@/types/banner'
import { useQuery } from '@tanstack/react-query'
import React from 'react'

export default function useBanners() {
    const {data,isError , isLoading , isFetching,refetch}=useQuery<Banner[]>({
        queryKey:["banners"],
        queryFn: () => api.get("/banner").then((res) => res.data.data),
        staleTime: 1000 * 60 * 5,
    })
  return {
    data,isError , isLoading , isFetching,refetch
  }
}
