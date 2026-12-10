import { api } from '@/lib/axios'
import { useQuery } from '@tanstack/react-query'
import React from 'react'
import usePlaces from '../places/use-places'

export default function useStoreTypes() {
    const { selectedPlace } = usePlaces()
    const { data, isLoading, error, refetch } = useQuery({
        queryKey: ["store-types" , selectedPlace?.id],
        queryFn: () => api.get(`/store-types/place/${selectedPlace?.id}`).then((res) => res.data.data),
    })

    return { data, isLoading, error, refetch }

}
