import { api } from '@/lib/axios'
import React, { useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query';
import { Place } from '@/types/place';

export default function usePlaces() {
    const [selectedPlace, setSelectPlace] = useState(()=>{
        const saved = localStorage.getItem("selectedPlace");
        return saved ? JSON.parse(saved) : null
    })

    useEffect(()=>{
        if(selectedPlace){
            localStorage.setItem("selectedPlace" , JSON.stringify(selectedPlace))
        }
    },[selectedPlace])

    const { data, isLoading, error, refetch } = useQuery({
        queryKey: ["places"],
        queryFn: () => api.get(`/places`).then((res) => res.data.data),
    })

    return { data, isLoading, error, refetch,selectedPlace, setSelectPlace }

}
