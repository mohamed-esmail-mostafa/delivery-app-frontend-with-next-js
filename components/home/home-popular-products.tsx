"use client"

import { SearchX } from "lucide-react"
import { useTranslation } from "react-i18next"

import ProductCard from "@/components/home/product-card"
import { Button } from "@/components/ui/button"
import type { ProductItem } from "@/hooks/use-delivery-catalog"

interface HomePopularProductsProps {
  products: ProductItem[]
  cartQuantities: Record<string, number>
  onAddToCart: (productId: string) => void
  onRemoveFromCart: (productId: string) => void
  onResetFilters: () => void
}

export default function HomePopularProducts({
  products,
  cartQuantities,
  onAddToCart,
  onRemoveFromCart,
  onResetFilters,
}: HomePopularProductsProps) {
  const { t } = useTranslation("home")

  return (
    <section
      id="popular"
      aria-labelledby="popular-products-heading"
      className="scroll-mt-20 space-y-4"
    >
      <div className="flex items-end justify-between gap-3">
        <div>
          <h2
            id="popular-products-heading"
            className="text-base font-semibold tracking-tight text-foreground sm:text-lg"
          >
            {t("products.title")}
          </h2>
          <p className="text-xs text-muted-foreground sm:text-sm">
            {t("products.subtitle")}
          </p>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border bg-card px-6 py-12 text-center">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <SearchX className="size-6" aria-hidden="true" />
          </span>
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-foreground">
              {t("search.emptyTitle")}
            </h3>
            <p className="text-xs text-muted-foreground">
              {t("search.emptyDescription")}
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onResetFilters}
            className="mt-1 rounded-xl border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground"
          >
            {t("search.resetFilters")}
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              quantity={cartQuantities[product.id] ?? 0}
              onAdd={onAddToCart}
              onRemove={onRemoveFromCart}
            />
          ))}
        </div>
      )}
    </section>
  )
}
