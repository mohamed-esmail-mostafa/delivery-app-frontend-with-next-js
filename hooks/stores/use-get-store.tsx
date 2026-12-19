import { api } from '@/lib/axios'
import { useQuery } from '@tanstack/react-query'

export default function useGetStore(slug:string) {
    const {data , isError , isLoading , error, isFetching}=useQuery({
        queryKey:["store" , slug],
        queryFn: () => api.get(`/stores/${slug}`).then((res) => res.data.data)})
  return {
    data , isError , isLoading , error, isFetching
  }
}
