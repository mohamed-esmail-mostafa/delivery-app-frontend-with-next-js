"use client"

import { useState } from "react"
import HomeBannersSection from "@/components/home/home-banners/home-banners-section"
import HomeCategoriesSection from "@/components/home/home-categories-section"
import HomeHeader from "@/components/home/home-header"
import HomeSearchSection from "@/components/home/home-search-section"
import useDeliveryCatalog from "@/hooks/use-delivery-catalog"
import HomeStoreTypes from "./store-type-section/home-store-types"
import HomeStoresSection from "./home-stores-section/home-stores-section"
import HomePlaceProducts from "./home-products-section/home-place-products"
import BottomNavigation from "../common/bottom-navigation/bottom-navigation"
export default function HomeShell() {

  const {

    searchQuery,

    selectedCategory,

    fastDeliveryOnly,


  } = useDeliveryCatalog()

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    selectedCategory !== "all" ||
    fastDeliveryOnly

  return (
    <div id="top" className="min-h-dvh bg-background text-foreground">
      <HomeHeader />

      <main className="mx-auto w-full max-w-7xl scroll-pb-24 space-y-8 px-4 py-6 pb-24 md:scroll-pb-10 md:px-6 md:py-8 md:pb-12">
        <HomeSearchSection />
        <HomeBannersSection />
        <HomeStoreTypes />
        <HomeCategoriesSection />
        <HomeStoresSection />
        <HomePlaceProducts />


        {/* <HomePopularProducts
          products={products}
          cartQuantities={cartQuantities}
          onAddToCart={addToCart}
          onRemoveFromCart={removeFromCart}
          onResetFilters={resetFilters}
        /> */}
      </main>

      {/* <HomeCartSheet
        open={cartOpen}
        onOpenChange={setCartOpen}
        entries={cartEntries}
        subtotal={subtotal}
        onAdd={addToCart}
        onRemove={removeFromCart}
        onClear={clearCart}
      /> */}

      {/* <HomeBottomNav
      /> */}
      <BottomNavigation />
    </div>
  )
}
