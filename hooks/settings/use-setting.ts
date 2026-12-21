'use client'

import { SettingsContext } from '@/context/settings-provider'
import { useContext } from 'react'


export default function useSettings() {
  const context = useContext(SettingsContext)

  if (!context) {
    throw new Error('useSettings must be used within SettingsProvider')
  }

  return context
}