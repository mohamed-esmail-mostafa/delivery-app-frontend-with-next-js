import { api } from '@/lib/axios';
import { User } from '@/types/users';
import { useQuery } from '@tanstack/react-query';


export default function useUsers() {
    // const { data, isLoading, error, refetch } = useQuery({
    //     queryKey: ["users"],
    //     queryFn: () => api.get("/users").then((res) => res.data.data),
    // });

    const query = useQuery<User[]>({
        queryKey: ["users"],
        queryFn: async () => {
            const res = await api.get("/users")
            return res.data
        },
    })



    return {
        // data, isLoading, error, refetch
        data: query.data ?? [],
        isLoading: query.isLoading,
        isFetching: query.isFetching,
        isError: query.isError,
        error: query.error,
        refetch: query.refetch,
    }
}
