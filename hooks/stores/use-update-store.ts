
import { api } from "@/lib/axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";


interface UpdateStorePayload {
  id: number;
  name: string;
  storeTypeId: number;
  address?: string;
  phone?: string;
  logo?: string;
  latitude?: number;
  longitude?: number;
}

export default function useUpdateStore() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...payload }: UpdateStorePayload) => {
      const { data } = await api.put(`/stores/update/${id}`, payload);
      return data;
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["stores"],
      });
    },
  });
}
