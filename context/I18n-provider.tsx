
'use client'

import { useEffect } from 'react'
import { I18nextProvider } from 'react-i18next'
import i18n from '@/i18n'

type ProvidersProps = {
  children: React.ReactNode
}

export default function I18nProvider({ children }: ProvidersProps) {
  useEffect(() => {
    const updateDocumentLanguage = (language: string) => {
      const locale = language.startsWith('ar') ? 'ar' : 'en'

      document.documentElement.lang = locale
      document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr'
    }

    updateDocumentLanguage(i18n.resolvedLanguage || i18n.language)

    i18n.on('languageChanged', updateDocumentLanguage)

    return () => {
      i18n.off('languageChanged', updateDocumentLanguage)
    }
  }, [])

  return (
    <I18nextProvider i18n={i18n}>
      {children}
    </I18nextProvider>
  )
}
