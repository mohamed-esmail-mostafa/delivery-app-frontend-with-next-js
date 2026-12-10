"use client"

import { useTheme } from "next-themes"
import { useTranslation } from "react-i18next"

export default function useImports() {
  const { t, i18n } = useTranslation("dashboard")
  const { t: tSettings } = useTranslation("settings")
  const { t: tc } = useTranslation("common")
  const {t:tValidations}=useTranslation("validations")
  const { t: tStoreTypes } = useTranslation("storeTypes")

  const currentLanguage = i18n.resolvedLanguage || i18n.language || "ar"
  const isArabic = currentLanguage.startsWith("ar")

  const { setTheme, resolvedTheme } = useTheme()

  return {
    t,
    tDashboard: t,
    tSettings,
    tc,
    tValidations,
    tStoreTypes,
    i18n,
    isArabic,
    setTheme,
    resolvedTheme,
  }
}
