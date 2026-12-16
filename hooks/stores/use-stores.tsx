import { api } from '@/lib/axios';
import { PaginatedStores } from '@/types/store';
import { useQuery } from '@tanstack/react-query';

interface UseStoresParams {
  page?: number;
  limit?: number;
  search?: string;
}

export default function useStores({ page = 1, limit = 10, search = '' }: UseStoresParams = {}) {
  const { data, isLoading, error, refetch, isError, isFetching } = useQuery<PaginatedStores>({
    queryKey: ['stores', page, limit, search],
    queryFn: () =>
      api
        .get('/stores', {
          params: {
            page,
            limit,
            ...(search.trim() ? { search: search.trim() } : {}),
          },
        })
        .then((res) => res.data),
  });

  return {
    data,
    isLoading,
    error,
    refetch,
    isError,
    isFetching,
  };
}
