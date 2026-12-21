import { usePlaces } from '@/context/places-provider'
import { api } from '@/lib/axios'
import { Store } from '@/types/store'
import { useQuery } from '@tanstack/react-query'
import React from 'react'

interface StoresResponse {
  success: boolean
  data: Store[]
  pagination: {
    total: number
    page: number
    limit: number
    totalPages: number
    hasNextPage: boolean
    hasPreviousPage: boolean
    nextPage: number | null
    previousPage: number | null
  }
}

interface UseStoresPlaceOptions {
  storeTypeId?: number
  search?: string
  page?: number
  limit?: number
}

export default function useStoresPlace({
  storeTypeId,
  search,
  page = 1,
  limit = 10,
}: UseStoresPlaceOptions = {}) {
  const { selectedPlace } = usePlaces()
  const placeId = selectedPlace?.id
  const { data, isError, isFetching, isLoading, error, refetch } = useQuery({
    queryKey: ["stores-place", placeId, storeTypeId, search, page, limit],
    enabled: Boolean(placeId),
    queryFn: async () => {
      const response = await api.get<StoresResponse>(`/stores/place/${placeId}`,
        {
          params: {
            ...(storeTypeId && { storeTypeId }),
            ...(search && { search }),
            page,
            limit,
          },
        }
      )

      return response.data
    },
    staleTime: 1000 * 60 * 5,
  })
  return {
    stores: data?.data ?? [],
    pagination: data?.pagination,
    isError,
    isFetching,
    isLoading,
    error,
    refetch,
  }
}


// usage

/**
 * Get all stores in selected place:
 const {
  stores,
  isLoading,
  isError,
} = useStoresPlace()
 * 



 Get stores by store type:
 * 

 const { stores, isLoading } = useStoresPlace({
  storeTypeId: 2,
})

* Search stores:
const { stores } = useStoresPlace({
  search: 'restaurant',
})

*Get stores with pagination:

const {
  stores,
  pagination,
  isLoading,
} = useStoresPlace({
  storeTypeId: 2,
  page: 1,
  limit: 10,
})

 */

