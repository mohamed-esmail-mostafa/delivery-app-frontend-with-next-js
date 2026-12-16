
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { CreateStorePayload } from "@/types/store";
import { api } from "@/lib/axios";

export default function useCreateStore() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: CreateStorePayload) => {
      const { data } = await api.post("/stores/create", payload);
      return data;
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["stores"],
      });
    },
  });
}
