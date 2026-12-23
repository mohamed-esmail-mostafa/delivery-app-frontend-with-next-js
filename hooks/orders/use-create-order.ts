import { api } from '@/lib/axios';
import { CreateOrderPayload, CreateOrderResponse } from '@/types/order';
import { useMutation } from '@tanstack/react-query';

export default function useCreateOrder() {
  return useMutation<CreateOrderResponse, Error, CreateOrderPayload>({
    mutationFn: async (payload) => {
      const { data } = await api.post<CreateOrderResponse>('/orders', payload);
      return data;
    },
  });
}
