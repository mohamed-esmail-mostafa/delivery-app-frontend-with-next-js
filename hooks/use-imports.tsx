"use client"

import { useTheme } from "next-themes"
import { useTranslation } from "react-i18next"

export default function useImports() {
  const { t, i18n } = useTranslation("dashboard")
  const { t: tSettings } = useTranslation("settings")
  const { t: tc } = useTranslation("common")
  const {t:tValidations}=useTranslation("validations")
  const { t: tStoreTypes } = useTranslation("storeTypes")
  const { t: tAuth } = useTranslation("auth")
  const { t: tUsers } = useTranslation("users")
  const { t: tPlaces } = useTranslation("places")
  const { t: tCategories } = useTranslation("categories")
  const { t: tStores } = useTranslation("stores")
  const { t: tMedia } = useTranslation("media")
  const { t: tProducts } = useTranslation("products")
  const {t:tCart}=useTranslation("cart")
  const {t:tCheckout}=useTranslation("checkout")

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
    tAuth,
    tUsers,
    tPlaces,
    tCategories,
    tStores,
    tMedia,
    tProducts,
    tCart,
    tCheckout,
    i18n,
    isArabic,
    setTheme,
    resolvedTheme,
  }
}
