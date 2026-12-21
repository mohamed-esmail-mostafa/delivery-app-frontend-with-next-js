import { api } from '@/lib/axios';
import { CreateProductPayload } from '@/types/product';
import { useMutation, useQueryClient } from '@tanstack/react-query';

interface BulkSaveInput {
  storeId: number;
  products: CreateProductPayload[];
}

export default function useBulkCreateProducts() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ products }: BulkSaveInput) => {
      const results = await Promise.all(
        products.map((product) => api.post('/products', product).then((res) => res.data))
      );
      return results;
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['products'],
      });
      queryClient.invalidateQueries({
        queryKey: ['store-products', variables.storeId],
      });
    },
  });
}
