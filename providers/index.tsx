'use client'
import I18nProvider from '@/context/I18n-provider'
import { ThemeProvider } from '@/context/theme-provider'
import React from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AuthProvider } from '@/context/auth-provider'
import CookieProvider from '@/context/cookie-provider'
import PlacesProvider from '@/context/places-provider'
import CartProvider from '@/context/cart-provider'
export default function Providers({ children }: { children: React.ReactNode }) {
  const queryClient = new QueryClient()

  return (
    <QueryClientProvider client={queryClient}>
      <I18nProvider>
        <ThemeProvider>
          <AuthProvider>
            <CookieProvider>
              <PlacesProvider>
                <CartProvider>
                  {children}
                </CartProvider>   
              </PlacesProvider>  
            </CookieProvider>
          </AuthProvider>
        </ThemeProvider>
      </I18nProvider>
    </QueryClientProvider>

  )
}
