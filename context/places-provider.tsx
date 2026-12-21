import { api } from '@/lib/axios'
import { Place } from '@/types/places'
import { useQuery } from '@tanstack/react-query'
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react'

interface PlacesContextType {
  data: Place[]
  isLoading: boolean
  selectedPlace: Place | null
  setSelectPlace: (place: Place) => void
}

const PlacesContext = createContext<PlacesContextType | undefined>(
  undefined
)

export default function PlacesProvider({ children }: { children: ReactNode }) {
    const [selectedPlace, setSelectedPlace] = useState<Place | null>(null)
    const [initialized, setInitialized] = useState(false)


   // Restore selected place
  useEffect(() => {
    const savedPlace = localStorage.getItem('selectedPlace')

    if (savedPlace) {
      try {
        setSelectedPlace(JSON.parse(savedPlace))
      } catch {
        localStorage.removeItem('selectedPlace')
      }
    }

    setInitialized(true)
  }, [])

  // Persist selected place
  useEffect(() => {
    if (!initialized) return

    if (selectedPlace) {
      localStorage.setItem(
        'selectedPlace',
        JSON.stringify(selectedPlace)
      )
    } else {
      localStorage.removeItem('selectedPlace')
    }
  }, [selectedPlace, initialized])

  const { data = [], isLoading } = useQuery<Place[]>({
    queryKey: ['places'],
    queryFn: () =>
      api.get('/places').then((res) => res.data?.data ?? []),
  })

  const setSelectPlace = (place: Place) => {
    setSelectedPlace(place)
  }

  return (
    <PlacesContext.Provider
      value={{
        data,
        isLoading,
        selectedPlace,
        setSelectPlace,
      }}
    >
      {children}
    </PlacesContext.Provider>
  )
}



export  function usePlaces() {
  const context = useContext(PlacesContext)

  if (!context) {
    throw new Error(
      'usePlaces must be used inside PlacesProvider'
    )
  }

  return context
}
