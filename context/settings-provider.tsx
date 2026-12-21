import { api } from '@/lib/axios'
import { Setting } from '@/types/settings'
import { useQuery } from '@tanstack/react-query'
import React, { createContext, ReactNode } from 'react'



interface SettingContextType {
  data: Setting | null
  isLoading: boolean
}

export const SettingsContext = createContext<SettingContextType | undefined>(
  undefined
)

export default function SettingsProvider({ children }: { children: ReactNode }) {

 const { data = null, isLoading } = useQuery<Setting | null>({
    queryKey: ['settings'],
    queryFn: () =>
      api.get('/settings').then((res) => res.data?.data ?? null),
  })


   return (
    <SettingsContext.Provider value={{ data, isLoading }}>
      {children}
    </SettingsContext.Provider>
  )
}
