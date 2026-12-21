"use client"

import useImports from "@/hooks/use-imports"
import usePlaceProducts from "@/hooks/products/use-place-products"
import Image from "next/image"
import Link from "next/link"
import React from "react"
import { Star, ShoppingBag } from "lucide-react"
import ProductCard from "../common/product-card"

export default function HomePlaceProducts() {
  const { tProducts, tc, isArabic } = useImports()

  const {
    products,
    isLoading,
    isError,
    refetch,
  } = usePlaceProducts({ limit: 8 })

  if (isLoading) {
    return (
      <section className="container py-10">
        <div className="mb-6 h-7 w-40 animate-pulse rounded bg-muted" />

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl border bg-card"
            >
              <div className="aspect-square animate-pulse bg-muted" />
              <div className="space-y-3 p-3">
                <div className="h-4 w-3/4 animate-pulse rounded bg-muted" />
                <div className="h-4 w-1/2 animate-pulse rounded bg-muted" />
              </div>
            </div>
          ))}
        </div>
      </section>
    )
  }

  if (isError) {
    return (
      <section className="container py-10 text-center">
        <p className="mb-3 text-sm text-muted-foreground">
          {tProducts("loadError")}
        </p>

        <button
          onClick={() => refetch()}
          className="text-sm font-medium text-primary hover:underline"
        >
          {tc("retry")}
        </button>
      </section>
    )
  }

  if (!products.length) {
    return (
      <section className="container py-10 text-center">
        <ShoppingBag className="mx-auto mb-3 size-10 text-muted-foreground" />

        <h2 className="font-semibold">
          {tProducts("emptyTitle")}
        </h2>

        <p className="mt-1 text-sm text-muted-foreground">
          {tProducts("emptyDescription")}
        </p>
      </section>
    )
  }

  return (
    <section className="container py-10">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold md:text-2xl">
            {tProducts("homeTitle")}
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            {tProducts("homeDescription")}
          </p>
        </div>

        <Link
          href="/products"
          className="text-sm font-medium text-primary hover:underline"
        >
          {tc("viewAll")}
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {products.slice(0, 8).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}