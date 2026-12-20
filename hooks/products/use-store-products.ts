import { api } from '@/lib/axios';
import { PaginatedProducts } from '@/types/product';
import { useQuery } from '@tanstack/react-query';

interface UseStoreProductsParams {
  storeId: number;
  page?: number;
  limit?: number;
  search?: string;
}

export default function useStoreProducts({
  storeId,
  page = 1,
  limit = 12,
  search = '',
}: UseStoreProductsParams) {
  return useQuery<PaginatedProducts>({
    queryKey: ['store-products', storeId, page, limit, search],
    enabled: Number.isFinite(storeId) && storeId > 0,
    queryFn: async () => {
      const { data } = await api.get<PaginatedProducts>(`/products/store/${storeId}`, {
        params: {
          page,
          limit,
          ...(search.trim() ? { search: search.trim() } : {}),
        },
      });
      return data;
    },
  });
}
