"use client"

import { useCallback, useMemo, useState } from "react"
import { useTranslation } from "react-i18next"
import {
  Beef,
  CakeSlice,
  Coffee,
  Flame,
  Pizza,
  Salad,
  ShoppingBasket,
  Sparkles,
  Tag,
  Zap,
  type LucideIcon,
} from "lucide-react"

export type DeliveryCategoryId =
  "all" | "burgers" | "pizza" | "bowls" | "coffee" | "desserts" | "groceries"

export interface BannerItem {
  id: string
  badge: string
  title: string
  description: string
  cta: string
  icon: LucideIcon
  targetCategory: DeliveryCategoryId
  emphasized?: boolean
}

export interface CategoryItem {
  id: DeliveryCategoryId
  label: string
  icon: LucideIcon
  count: number
}

export interface ProductItem {
  id: string
  name: string
  vendor: string
  description: string
  category: Exclude<DeliveryCategoryId, "all">
  price: number
  rating: number
  deliveryMinutes: number
  popular: boolean
  icon: LucideIcon
}

export interface CartEntry {
  product: ProductItem
  quantity: number
}

export default function useDeliveryCatalog() {
  const { t } = useTranslation("home")

  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] =
    useState<DeliveryCategoryId>("all")
  const [fastDeliveryOnly, setFastDeliveryOnly] = useState(false)
  const [cartQuantities, setCartQuantities] = useState<Record<string, number>>(
    {}
  )

  const banners = useMemo<BannerItem[]>(
    () => [
      {
        id: "freeDelivery",
        badge: t("banners.items.freeDelivery.badge"),
        title: t("banners.items.freeDelivery.title"),
        description: t("banners.items.freeDelivery.description"),
        cta: t("banners.items.freeDelivery.cta"),
        icon: Tag,
        targetCategory: "all",
        emphasized: true,
      },
      {
        id: "express",
        badge: t("banners.items.express.badge"),
        title: t("banners.items.express.title"),
        description: t("banners.items.express.description"),
        cta: t("banners.items.express.cta"),
        icon: Zap,
        targetCategory: "groceries",
      },
      {
        id: "combos",
        badge: t("banners.items.combos.badge"),
        title: t("banners.items.combos.title"),
        description: t("banners.items.combos.description"),
        cta: t("banners.items.combos.cta"),
        icon: Sparkles,
        targetCategory: "burgers",
      },
    ],
    [t]
  )

  const products = useMemo<ProductItem[]>(
    () => [
      {
        id: "smashBurger",
        name: t("products.items.smashBurger.name"),
        vendor: t("products.items.smashBurger.vendor"),
        description: t("products.items.smashBurger.description"),
        category: "burgers",
        price: 12.5,
        rating: 4.9,
        deliveryMinutes: 18,
        popular: true,
        icon: Beef,
      },
      {
        id: "trufflePizza",
        name: t("products.items.trufflePizza.name"),
        vendor: t("products.items.trufflePizza.vendor"),
        description: t("products.items.trufflePizza.description"),
        category: "pizza",
        price: 15.0,
        rating: 4.8,
        deliveryMinutes: 24,
        popular: true,
        icon: Pizza,
      },
      {
        id: "harvestBowl",
        name: t("products.items.harvestBowl.name"),
        vendor: t("products.items.harvestBowl.vendor"),
        description: t("products.items.harvestBowl.description"),
        category: "bowls",
        price: 14.0,
        rating: 4.9,
        deliveryMinutes: 16,
        popular: true,
        icon: Salad,
      },
      {
        id: "icedLatte",
        name: t("products.items.icedLatte.name"),
        vendor: t("products.items.icedLatte.vendor"),
        description: t("products.items.icedLatte.description"),
        category: "coffee",
        price: 5.5,
        rating: 4.8,
        deliveryMinutes: 12,
        popular: true,
        icon: Coffee,
      },
      {
        id: "pistachioTiramisu",
        name: t("products.items.pistachioTiramisu.name"),
        vendor: t("products.items.pistachioTiramisu.vendor"),
        description: t("products.items.pistachioTiramisu.description"),
        category: "desserts",
        price: 7.25,
        rating: 4.7,
        deliveryMinutes: 20,
        popular: true,
        icon: CakeSlice,
      },
      {
        id: "organicBox",
        name: t("products.items.organicBox.name"),
        vendor: t("products.items.organicBox.vendor"),
        description: t("products.items.organicBox.description"),
        category: "groceries",
        price: 18.0,
        rating: 4.9,
        deliveryMinutes: 15,
        popular: true,
        icon: ShoppingBasket,
      },
      {
        id: "crispyChicken",
        name: t("products.items.crispyChicken.name"),
        vendor: t("products.items.crispyChicken.vendor"),
        description: t("products.items.crispyChicken.description"),
        category: "burgers",
        price: 10.5,
        rating: 4.7,
        deliveryMinutes: 19,
        popular: true,
        icon: Beef,
      },
      {
        id: "matchaTonic",
        name: t("products.items.matchaTonic.name"),
        vendor: t("products.items.matchaTonic.vendor"),
        description: t("products.items.matchaTonic.description"),
        category: "coffee",
        price: 6.25,
        rating: 4.8,
        deliveryMinutes: 14,
        popular: true,
        icon: Coffee,
      },
    ],
    [t]
  )

  const categories = useMemo<CategoryItem[]>(() => {
    const definitions: Array<{ id: DeliveryCategoryId; icon: LucideIcon }> = [
      { id: "all", icon: Flame },
      { id: "burgers", icon: Beef },
      { id: "pizza", icon: Pizza },
      { id: "bowls", icon: Salad },
      { id: "coffee", icon: Coffee },
      { id: "desserts", icon: CakeSlice },
      { id: "groceries", icon: ShoppingBasket },
    ]

    return definitions.map((cat) => ({
      id: cat.id,
      label: t(`categories.items.${cat.id}`),
      icon: cat.icon,
      count:
        cat.id === "all"
          ? products.length
          : products.filter((p) => p.category === cat.id).length,
    }))
  }, [products, t])

  const filteredProducts = useMemo(() => {
    const normalized = searchQuery.trim().toLowerCase()
    return products.filter((product) => {
      if (selectedCategory !== "all" && product.category !== selectedCategory) {
        return false
      }
      if (fastDeliveryOnly && product.deliveryMinutes > 20) {
        return false
      }
      if (!normalized) {
        return true
      }
      return (
        product.name.toLowerCase().includes(normalized) ||
        product.vendor.toLowerCase().includes(normalized) ||
        product.description.toLowerCase().includes(normalized)
      )
    })
  }, [fastDeliveryOnly, products, searchQuery, selectedCategory])

  const addToCart = useCallback((productId: string) => {
    setCartQuantities((prev) => ({
      ...prev,
      [productId]: (prev[productId] ?? 0) + 1,
    }))
  }, [])

  const removeFromCart = useCallback((productId: string) => {
    setCartQuantities((prev) => {
      const current = prev[productId] ?? 0
      if (current <= 1) {
        const rest = { ...prev }
        delete rest[productId]
        return rest
      }
      return { ...prev, [productId]: current - 1 }
    })
  }, [])

  const clearCart = useCallback(() => {
    setCartQuantities({})
  }, [])

  const resetFilters = useCallback(() => {
    setSearchQuery("")
    setSelectedCategory("all")
    setFastDeliveryOnly(false)
  }, [])

  const cartEntries = useMemo<CartEntry[]>(() => {
    return Object.entries(cartQuantities)
      .map(([productId, quantity]) => {
        const product = products.find((item) => item.id === productId)
        if (!product || quantity <= 0) return null
        return { product, quantity }
      })
      .filter((entry): entry is CartEntry => entry !== null)
  }, [cartQuantities, products])

  const totalItems = useMemo(
    () => cartEntries.reduce((sum, entry) => sum + entry.quantity, 0),
    [cartEntries]
  )

  const subtotal = useMemo(
    () =>
      cartEntries.reduce(
        (sum, entry) => sum + entry.product.price * entry.quantity,
        0
      ),
    [cartEntries]
  )

  return {
    banners,
    categories,
    products: filteredProducts,
    allProductsCount: products.length,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    fastDeliveryOnly,
    setFastDeliveryOnly,
    resetFilters,
    cartQuantities,
    cartEntries,
    totalItems,
    subtotal,
    addToCart,
    removeFromCart,
    clearCart,
  }
}
