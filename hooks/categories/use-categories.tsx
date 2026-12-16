import { api } from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import React from 'react'

export default function useCategories() {
    const { data, isLoading, error, refetch, isError, isFetching } = useQuery({
        queryKey: ["categories"],
        queryFn: () => api.get("/categories").then((res) => res.data.data),
    });
    return {
        data, isLoading, error, refetch, isError, isFetching
    }
}
