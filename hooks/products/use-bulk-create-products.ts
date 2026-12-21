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
      const { data } = await api.post('/products/bulk', {
        products,
      });

      return data;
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