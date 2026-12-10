"use client"

import { Clock, Minus, Plus, Star } from "lucide-react"
import { useTranslation } from "react-i18next"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { ProductItem } from "@/hooks/use-delivery-catalog"

interface ProductCardProps {
  product: ProductItem
  quantity: number
  onAdd: (productId: string) => void
  onRemove: (productId: string) => void
}

export default function ProductCard({
  product,
  quantity,
  onAdd,
  onRemove,
}: ProductCardProps) {
  const { t } = useTranslation("home")
  const Icon = product.icon

  return (
    <Card className="flex h-full flex-col justify-between gap-0 rounded-2xl border border-border bg-card py-0 ring-0 transition-all hover:border-primary/40 hover:shadow-sm">
      <div>
        <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-primary/[0.06]">
          <div className="flex size-16 items-center justify-center rounded-2xl bg-primary/12 text-primary transition-transform duration-200 group-hover/card:scale-105">
            <Icon className="size-8" aria-hidden="true" />
          </div>

          {product.popular && (
            <Badge className="absolute start-3 top-3 rounded-full px-2.5 py-0.5 text-[11px] font-semibold">
              {t("products.popularTag")}
            </Badge>
          )}

          <span className="absolute end-3 top-3 inline-flex items-center gap-1 rounded-full border border-border bg-background/90 px-2.5 py-0.5 text-[11px] font-medium text-foreground backdrop-blur-xs">
            <Clock className="size-3 text-primary" aria-hidden="true" />
            <span>
              {t("products.minutes", { count: product.deliveryMinutes })}
            </span>
          </span>
        </div>

        <CardHeader className="gap-1 px-4 pt-4 pb-2">
          <div className="flex items-center justify-between gap-2">
            <span className="truncate text-xs font-medium text-muted-foreground">
              {product.vendor}
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-foreground">
              <Star
                className="size-3.5 fill-primary text-primary"
                aria-hidden="true"
              />
              <span>{product.rating.toFixed(1)}</span>
            </span>
          </div>
          <CardTitle className="text-base font-semibold text-balance text-foreground">
            {product.name}
          </CardTitle>
        </CardHeader>

        <CardContent className="px-4 pb-4">
          <CardDescription className="line-clamp-2 text-xs leading-relaxed text-pretty">
            {product.description}
          </CardDescription>
        </CardContent>
      </div>

      <CardFooter className="items-center justify-between gap-3 border-t border-border bg-muted/30 px-4 py-3">
        <span className="text-base font-bold tracking-tight text-foreground">
          ${product.price.toFixed(2)}
        </span>

        {quantity > 0 ? (
          <div className="inline-flex items-center gap-1 rounded-xl border border-primary/25 bg-primary/10 p-0.5">
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={() => onRemove(product.id)}
              aria-label={`${t("products.decrease")}: ${product.name}`}
              className="size-7 rounded-lg text-primary hover:bg-primary hover:text-primary-foreground"
            >
              <Minus className="size-3.5" aria-hidden="true" />
            </Button>
            <span
              className="min-w-6 text-center text-xs font-semibold text-primary"
              aria-live="polite"
            >
              {quantity}
            </span>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={() => onAdd(product.id)}
              aria-label={`${t("products.increase")}: ${product.name}`}
              className="size-7 rounded-lg text-primary hover:bg-primary hover:text-primary-foreground"
            >
              <Plus className="size-3.5" aria-hidden="true" />
            </Button>
          </div>
        ) : (
          <Button
            type="button"
            size="sm"
            onClick={() => onAdd(product.id)}
            className="h-8 gap-1.5 rounded-xl px-3 text-xs font-semibold"
          >
            <Plus className="size-3.5" aria-hidden="true" />
            <span>{t("products.add")}</span>
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}
