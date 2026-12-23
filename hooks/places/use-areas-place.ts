import { usePlaces } from '@/context/places-provider'
import { api } from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import React from 'react'

export default function useAreasPlace() {
  const { selectedPlace } = usePlaces()
    const placeSlug = selectedPlace?.slug;
      const { data, isError, isFetching, isLoading, error, refetch } = useQuery({
        queryKey: ["place-areas", placeSlug],
        enabled: Boolean(placeSlug),
        queryFn: async () => { const response = await api.get(`/areas/place/${placeSlug}`)
          return response.data.data
        },
        staleTime: 1000 * 60 * 5,
      })
  return {
    areas:data,
    areasIsError:isError, 
    areasIsFetching:isFetching, 
    areasIsLoading:isLoading, 
    areasError:error, 
    areasRefetch:refetch
  }
}
