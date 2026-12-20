import { api } from '@/lib/axios';
import { Product, UpdateProductPayload } from '@/types/product';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export default function useUpdateProduct(storeId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...payload }: UpdateProductPayload) => {
      const { data } = await api.patch<Product>(`/products/${id}`, payload);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['store-products', storeId],
      });
      queryClient.invalidateQueries({
        queryKey: ['products'],
      });
      queryClient.invalidateQueries({
        queryKey: ['product'],
      });
    },
  });
}
