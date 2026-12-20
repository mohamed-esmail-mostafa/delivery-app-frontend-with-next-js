import { api } from '@/lib/axios';
import { Product } from '@/types/product';
import { useQuery } from '@tanstack/react-query';

interface GetProductResponse {
  success: boolean;
  data: Product;
}

export default function useGetProduct(slug?: string) {
  const { data, isError, isLoading, error, isFetching, refetch } = useQuery<Product>({
    queryKey: ['product', slug],
    enabled: Boolean(slug),
    queryFn: async () => {
      const { data } = await api.get<GetProductResponse>(`/products/${slug}`);
      return data.data;
    },
  });

  return {
    data,
    isError,
    isLoading,
    error,
    isFetching,
    refetch,
  };
}
