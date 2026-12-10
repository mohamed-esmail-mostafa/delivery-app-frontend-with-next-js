"use client"

import { useState } from "react"

import HomeBannersSection from "@/components/home/home-banners-section"
import HomeBottomNav from "@/components/home/home-bottom-nav"
import HomeCartSheet from "@/components/home/home-cart-sheet"
import HomeCategoriesSection from "@/components/home/home-categories-section"
import HomeHeader from "@/components/home/home-header"
import HomePopularProducts from "@/components/home/home-popular-products"
import HomeSearchSection from "@/components/home/home-search-section"
import useDeliveryCatalog from "@/hooks/use-delivery-catalog"
import useAuth from "@/hooks/auth/use-auth"
import Cookies from 'js-cookie'
import HomeStoreTypes from "./home-store-types"
export default function HomeShell() {
  const [cartOpen, setCartOpen] = useState(false)
  const {isLoading , isAuthenticated , user}=useAuth()
  
  const {
    banners,
    categories,
    products,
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
  } = useDeliveryCatalog()

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    selectedCategory !== "all" ||
    fastDeliveryOnly

  return (
    <div id="top" className="min-h-dvh bg-background text-foreground">
      <HomeHeader
        totalItems={totalItems}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="mx-auto w-full max-w-7xl scroll-pb-24 space-y-8 px-4 py-6 pb-24 md:scroll-pb-10 md:px-6 md:py-8 md:pb-12">
        <HomeSearchSection
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          fastDeliveryOnly={fastDeliveryOnly}
          onToggleFastDelivery={() => setFastDeliveryOnly((prev) => !prev)}
          resultsCount={products.length}
          hasActiveFilters={hasActiveFilters}
          onResetFilters={resetFilters}
        />

        <HomeStoreTypes />

        <HomeBannersSection
          banners={banners}
          onSelectCategory={(categoryId) => {
            setSelectedCategory(categoryId)
            const reducedMotion = window.matchMedia(
              "(prefers-reduced-motion: reduce)"
            ).matches
            document.getElementById("popular")?.scrollIntoView({
              behavior: reducedMotion ? "auto" : "smooth",
              block: "start",
            })
          }}
        />

        <HomeCategoriesSection
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        <HomePopularProducts
          products={products}
          cartQuantities={cartQuantities}
          onAddToCart={addToCart}
          onRemoveFromCart={removeFromCart}
          onResetFilters={resetFilters}
        />
      </main>

      <HomeCartSheet
        open={cartOpen}
        onOpenChange={setCartOpen}
        entries={cartEntries}
        subtotal={subtotal}
        onAdd={addToCart}
        onRemove={removeFromCart}
        onClear={clearCart}
      />

      <HomeBottomNav
        totalItems={totalItems}
        onOpenCart={() => setCartOpen(true)}
      />
    </div>
  )
}
