import { api } from '@/lib/axios'
import { useQuery } from '@tanstack/react-query'


export default function useAttributes() {
    const {data,isError,isFetching,isLoading}=useQuery({
        queryKey:["attributes"],
        queryFn:()=>api.get("/attributes").then((res) => res.data)
    })
  return {
    data,isError,isFetching,isLoading
  }
}
