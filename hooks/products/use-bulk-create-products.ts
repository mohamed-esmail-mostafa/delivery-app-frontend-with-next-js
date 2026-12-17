import { api } from '@/lib/axios';
import { BulkCreateProductsPayload } from '@/types/product';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export default function useBulkCreateProducts() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: BulkCreateProductsPayload) => {
      const { data } = await api.post('/products/bulk', payload);
      return data;
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['products'],
      });
      queryClient.invalidateQueries({
        queryKey: ['store-products', String(variables.storeId)],
      });
    },
  });
}
