import useImports from '@/hooks/use-imports'
import { Product } from '@/types/product'
import { ShoppingBag } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { Button } from '../ui/button'
import { Card } from '../ui/card'
import AddToCartButton from '../cart/add-to-cart-button'

interface ProductCardProps {
  product: Product
}
export default function ProductCard({ product }: ProductCardProps) {
  const { tProducts } = useImports()
  return (
    <Card
      key={product.id}

      className="group overflow-hidden rounded-2xl border bg-card transition-shadow hover:shadow-md"
    >
      <Link href={`/products/${product.slug}`} className="relative aspect-square overflow-hidden bg-muted">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            unoptimized
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 50vw, 25vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <ShoppingBag className="size-10 text-muted-foreground" />
          </div>
        )}

        {product.isFeatured && (
          <span className="absolute start-2 top-2 rounded-full bg-primary px-2 py-1 text-xs font-medium text-primary-foreground">
            {tProducts("featured")}
          </span>
        )}
      </Link>

      <div className="p-3">
        <h3 className="truncate text-sm font-semibold">
          {product.name}
        </h3>

        {product.description && (
          <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
            {product.description}
          </p>
        )}

        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="font-bold text-primary">
            {product.price}
          </span>

          {product.isAvailable && (
            <span className="text-xs text-green-600">
              {tProducts("available")}
            </span>
          )}
        </div>

        <AddToCartButton
          // product={{
          //   id: product.id,
          //   storeId: product.storeId,
          //   name: product.name,
          //   price: Number(product.price),
          //   image: product.image,
          // }}
          product={product}
        />
      </div>
    </Card>
  )
}
