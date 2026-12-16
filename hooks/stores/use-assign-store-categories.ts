import { api } from '@/lib/axios';
import { AssignCategoriesPayload } from '@/types/store';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export default function useAssignStoreCategories() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: AssignCategoriesPayload) => {
      const { data } = await api.post('/stores/assign-categories', payload);
      return data;
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['store-categories', variables.storeId],
      });
      queryClient.invalidateQueries({
        queryKey: ['stores'],
      });
    },
  });
}
