
import { api } from "@/lib/axios"
import { useMutation, useQueryClient } from "@tanstack/react-query"


export interface CreateUserPayload {
  name: string
  email: string
  password: string
  role: "user" | "admin"
}

export default function useCreateUser() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (payload: CreateUserPayload) => {
      const response = await api.post("/users", payload)
      return response.data
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["users"],
      })
    },
  })
}
