import { api } from "@/lib/axios"
import type { StoreType } from "@/types/store-type"
import { useQuery } from "@tanstack/react-query"
import usePlaces from "../places/use-places"

export default function usePlaceStoreTypes() {
  const { selectedPlace } = usePlaces()
  const placeId = selectedPlace?.id

  const { data = [], isLoading, error, refetch } = useQuery<StoreType[]>({
    queryKey: ["store-types", placeId],
    enabled: Boolean(placeId),
    queryFn: () =>
      api
        .get(`/store-types/place/${placeId}`)
        .then((res) => res.data?.data ?? []),
  })

  return { data, isLoading, error, refetch }
}
