
'use client'

import { usePlaces } from '@/context/places-provider'
import { api } from '@/lib/axios'
import { useQuery } from '@tanstack/react-query'

interface Product {
  id: number
  name: string
  slug: string
  description: string | null
  price: number
  image: string | null
  isActive: boolean
  isFeatured: boolean
  isAvailable: boolean
  storeId: number
  categoryId: number
  storeCategoryId: number
  createdAt: string
  updatedAt: string
  attributes: any[]
}

interface ProductsResponse {
  success: boolean
  data: Product[]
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

interface UsePlaceProductsOptions {
  storeTypeId?: number
  search?: string
  page?: number
  limit?: number
}

export default function usePlaceProducts({
  storeTypeId,
  search,
  page = 1,
  limit = 10,
}: UsePlaceProductsOptions = {}) {
  const { selectedPlace } = usePlaces()
  const placeId = selectedPlace?.id

  const {
    data,
    isError,
    isFetching,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: [
      'place-products',
      placeId,
      storeTypeId,
      search,
      page,
      limit,
    ],

    enabled: Boolean(placeId),

    queryFn: async () => {
      const response = await api.get<ProductsResponse>(
        `/products/place/${placeId}`,
        {
          params: {
            ...(storeTypeId !== undefined && { storeTypeId }),
            ...(search?.trim() && { search: search.trim() }),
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
    products: data?.data ?? [],
    pagination: data?.pagination,
    isError,
    isFetching,
    isLoading,
    error,
    refetch,
  }
}

