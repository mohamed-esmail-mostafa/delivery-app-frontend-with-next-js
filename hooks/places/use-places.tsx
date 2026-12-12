
"use client";

import { api } from '@/lib/axios';
import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Place } from '@/types/places';

export default function usePlaces() {
    const [selectedPlace, setSelectPlace] = useState<Place | null>(null);
    const [isInitialized, setIsInitialized] = useState(false);

    // Read selected place from localStorage
    useEffect(() => {
        try {
            const saved = localStorage.getItem("selectedPlace");

            if (saved) {
                setSelectPlace(JSON.parse(saved));
            }
        } catch (error) {
            console.error("Failed to load selected place:", error);
            localStorage.removeItem("selectedPlace");
        } finally {
            setIsInitialized(true);
        }
    }, []);

    // Save selected place to localStorage
    useEffect(() => {
        if (!isInitialized) return;

        if (selectedPlace) {
            localStorage.setItem(
                "selectedPlace",
                JSON.stringify(selectedPlace)
            );
        } else {
            localStorage.removeItem("selectedPlace");
        }
    }, [selectedPlace, isInitialized]);

    // Fetch places
    const { data, isLoading, error, refetch , isError , isFetching } = useQuery({
        queryKey: ["places"],
        queryFn: () => api.get("/places").then((res) => res.data.data),
    });

    return {
        data,
        isLoading,
        error,
        refetch,
        selectedPlace,
        setSelectPlace,
        isInitialized,
        isError,
        isFetching
    };
}
