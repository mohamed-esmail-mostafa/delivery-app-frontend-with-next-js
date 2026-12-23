"use client"

import useImports from "@/hooks/use-imports"
import usePlaceProducts from "@/hooks/products/use-place-products"
import Image from "next/image"
import Link from "next/link"
import React from "react"
import { Star, ShoppingBag } from "lucide-react"
import ProductCard from "../../common/product-card"
import ProductsLoading from "./products-loading"
import ProductsError from "./products-error"
import SectionTitle from "@/components/ui/section-title"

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
      <ProductsLoading />
    )
  }

  if (isError) {
    return (
      <ProductsError />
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


      <SectionTitle
        title={tProducts("homeTitle")}
        subtitle={tProducts("homeDescription")} >
        <Link
          href="/products"
          className="text-sm font-medium text-primary hover:underline"
        >
          {tc("view-all")}
        </Link>
      </SectionTitle>

      <div className="grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-4">
        {products.slice(0, 8).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}