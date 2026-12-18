import { api } from '@/lib/axios'
import { useQuery } from '@tanstack/react-query'
import React from 'react'

export default function useMedia(nextCursor?: string | null,
    folder?: string) {
    const { data, isError, isLoading, isFetching ,refetch} = useQuery({
        queryKey: ["media", nextCursor, folder],
        queryFn: () => api.get("/media", {
            params: {
                nextCursor: nextCursor || undefined,
                folder: folder || undefined,
            },
        }).then((res) => res.data),
        placeholderData: (previousData) => previousData,
    })
    return {
        data, isError, isLoading, isFetching,refetch
    }
}
