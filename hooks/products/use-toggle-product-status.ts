import { api } from '@/lib/axios';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export type ProductToggleField = 'active' | 'featured' | 'available';

interface ToggleProductParams {
  id: number;
  field: ProductToggleField;
}

export default function useToggleProductStatus(storeId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, field }: ToggleProductParams) => {
      const { data } = await api.patch(`/products/${id}/toggle-${field}`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['store-products', storeId],
      });
    },
  });
}
