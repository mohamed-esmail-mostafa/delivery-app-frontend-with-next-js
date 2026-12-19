import { usePlaces } from "@/context/places-provider"
import { api } from "@/lib/axios"
import type { StoreType } from "@/types/store-type"
import { useQuery } from "@tanstack/react-query"

export default function usePlaceStoreTypes() {
  const { selectedPlace } = usePlaces()
  const placeId = selectedPlace?.id

  const { data = [], isLoading, error, refetch , isFetching,isError} = useQuery<StoreType[]>({
    queryKey: ["store-types", placeId],
    enabled: Boolean(placeId),
    queryFn: () => api.get(`/store-types/place/${placeId}`).then((res) => res.data?.data ?? []),
    staleTime: 1000 * 60 * 5,
  })

  return { data, isLoading, error, refetch,isFetching,isError }
}
