import { api } from '@/lib/axios';
import { User, UsersResponse } from '@/types/users';
import { useQuery } from '@tanstack/react-query';

const emptyUsersResponse: UsersResponse = {
    data: [],
    meta: {
        total: 0,
        page: 1,
        limit: 10,
        totalPages: 0,
    },
};

export default function useUsers() {


    const query = useQuery<UsersResponse>({
        queryKey: ["users"],
        queryFn: async () => {
            const res = await api.get<UsersResponse>("/users")
            return res.data
        },
    })



    return {
        // data, isLoading, error, refetch
        data: query.data  ?? emptyUsersResponse,
        isLoading: query.isLoading,
        isFetching: query.isFetching,
        isError: query.isError,
        error: query.error,
        refetch: query.refetch,
    }
}
