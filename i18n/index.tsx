import i18n from "i18next"
import { initReactI18next } from "react-i18next"
import LanguageDetector from "i18next-browser-languagedetector"

// English Files
import enDashboard from "./locales/en/dashboard.json"
import enHome from "./locales/en/home.json"
import enSettings from "./locales/en/settings.json"
import enCommon from "./locales/en/common.json"
import enValidations from "./locales/en/validations.json"
import enStoreTypes from "./locales/en/store-types.json"
import enAuth from './locales/en/auth.json'
import enUsers from './locales/en/users.json'
import enPlaces from './locales/en/places.json'
import enCategories from './locales/en/categories.json'
import enStores from './locales/en/stores.json'
import enMedia from './locales/en/media.json'
import enProducts from './locales/en/products.json'
import enCart from './locales/en/cart.json'
import enCheckout from './locales/en/checkout.json'
// Arabic Files
import arDashboard from "./locales/ar/dashboard.json"
import arHome from "./locales/ar/home.json"
import arSettings from "./locales/ar/settings.json"
import arCommon from "./locales/ar/common.json"
import arValidations from "./locales/ar/validations.json"
import arStoreTypes from "./locales/ar/store-types.json"
import arAuth from './locales/ar/auth.json'
import arUsers from './locales/ar/users.json'
import arPlaces from './locales/ar/places.json'
import arCategories from './locales/ar/categories.json'
import arStores from './locales/ar/stores.json'
import arMedia from './locales/ar/media.json'
import arProducts from './locales/ar/products.json'
import arCart from './locales/ar/cart.json'
import arCheckout from './locales/ar/checkout.json'



if (!i18n.isInitialized) {
  i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      resources: {
        en: {
          dashboard: enDashboard,
          home: enHome,
          settings: enSettings,
          common: enCommon,
          validations: enValidations,
          storeTypes: enStoreTypes,
          auth: enAuth,
          users: enUsers,
          places: enPlaces,
          categories: enCategories,
          stores: enStores,
          media: enMedia,
          products: enProducts,
          cart: enCart,
          checkout:enCheckout
        },
        ar: {
          dashboard: arDashboard,
          home: arHome,
          settings: arSettings,
          common: arCommon,
          validations: arValidations,
          storeTypes: arStoreTypes,
          auth: arAuth,
          users: arUsers,
          places: arPlaces,
          categories: arCategories,
          stores: arStores,
          media: arMedia,
          products: arProducts,
          cart: arCart,
          checkout:arCheckout
        },
      },
      supportedLngs: ["en", "ar"],
      fallbackLng: "ar",
      defaultNS: "dashboard",
      ns: [
        "dashboard",
        "home",
        "settings",
        "common",
        "validations",
        "storeTypes",
        "stores",
        "auth",
        "users",
        "places",
        "media",
        "products",
        "cart",
        "checkout"
      ],

      detection: {
        order: ["localStorage", "navigator"],
        caches: ["localStorage"],
      },

      interpolation: {
        escapeValue: false,
      },

      react: {
        useSuspense: false,
      },
    })
}

export default i18n
