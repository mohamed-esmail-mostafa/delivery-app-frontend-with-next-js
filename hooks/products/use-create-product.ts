import { api } from '@/lib/axios';
import { CreateProductPayload, Product } from '@/types/product';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';

export default function useCreateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: CreateProductPayload) => {
      const { data } = await api.post<Product>('/products', payload);
      return data;
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['store-products', variables.storeId],
      });
      queryClient.invalidateQueries({
        queryKey: ['products'],
      });
    },
    onError: (error: AxiosError<{ message?: string | string[] }>) => {
      console.error('Create product error:', error.response?.status, error.response?.data ?? error.message);
    },
  });
}
