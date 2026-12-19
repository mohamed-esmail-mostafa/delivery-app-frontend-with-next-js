import { api } from '@/lib/axios'
import { useQuery } from '@tanstack/react-query'
import React from 'react'

export default function useBanners() {
    const {data,isError , isLoading , isFetching}=useQuery({
        queryKey:["banners"],
        queryFn: () => api.get("/banners").then((res) => res.data),
    })
  return {
    data,isError , isLoading , isFetching
  }
}
