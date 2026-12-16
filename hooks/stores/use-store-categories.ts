import { api } from '@/lib/axios';
import { Category } from '@/types/category';
import { useQuery } from '@tanstack/react-query';

interface StoreCategoriesResponse {
  success: boolean;
  data: Category[];
}

export default function useStoreCategories(storeId?: number | null) {
  return useQuery<Category[]>({
    queryKey: ['store-categories', storeId],
    enabled: !!storeId,
    queryFn: async () => {
      const { data } = await api.get<StoreCategoriesResponse>(`/stores/${storeId}/categories`);
      return data.data ?? [];
    },
  });
}
