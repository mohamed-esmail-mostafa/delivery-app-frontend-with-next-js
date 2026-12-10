"use client"

import { useState } from "react"
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react"
import { useTranslation } from "react-i18next"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import type { CartEntry } from "@/hooks/use-delivery-catalog"

interface HomeCartSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  entries: CartEntry[]
  subtotal: number
  onAdd: (productId: string) => void
  onRemove: (productId: string) => void
  onClear: () => void
}

export default function HomeCartSheet({
  open,
  onOpenChange,
  entries,
  subtotal,
  onAdd,
  onRemove,
  onClear,
}: HomeCartSheetProps) {
  const { t, i18n } = useTranslation("home")
  const [orderPlaced, setOrderPlaced] = useState(false)

  const isArabic = (i18n.resolvedLanguage || i18n.language || "ar").startsWith(
    "ar"
  )

  const handleCheckout = () => {
    setOrderPlaced(true)
    onClear()
  }

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setOrderPlaced(false)
    }
    onOpenChange(nextOpen)
  }

  return (
    <Sheet open={open} onOpenChange={handleOpenChange}>
      <SheetContent
        side={isArabic ? "left" : "right"}
        className="flex w-[90vw] flex-col gap-0 p-0 sm:max-w-md"
      >
        <SheetHeader className="border-b border-border px-5 py-4 text-start">
          <SheetTitle className="flex items-center gap-2 text-base font-semibold">
            <ShoppingBag className="size-4 text-primary" aria-hidden="true" />
            <span>{t("cart.title")}</span>
          </SheetTitle>
          <SheetDescription className="text-xs text-muted-foreground">
            {t("cart.description")}
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto overscroll-contain p-5">
          {orderPlaced ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 py-12 text-center">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <CheckCircle2 className="size-6" aria-hidden="true" />
              </span>
              <p className="max-w-xs text-sm font-medium text-foreground">
                {t("cart.orderConfirmed")}
              </p>
            </div>
          ) : entries.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 py-12 text-center">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <ShoppingBag className="size-6" aria-hidden="true" />
              </span>
              <div className="space-y-1">
                <p className="text-sm font-semibold text-foreground">
                  {t("cart.emptyTitle")}
                </p>
                <p className="text-xs text-muted-foreground">
                  {t("cart.emptyDescription")}
                </p>
              </div>
            </div>
          ) : (
            <ul className="space-y-3">
              {entries.map(({ product, quantity }) => {
                const Icon = product.icon
                return (
                  <li
                    key={product.id}
                    className="flex items-center gap-3 rounded-xl border border-border bg-card p-3"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {product.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        ${(product.price * quantity).toFixed(2)}
                      </p>
                    </div>

                    <div className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-border bg-muted/40 p-0.5">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-xs"
                        onClick={() => onRemove(product.id)}
                        aria-label={`${t("products.decrease")}: ${product.name}`}
                      >
                        <Minus className="size-3" aria-hidden="true" />
                      </Button>
                      <span className="min-w-5 text-center text-xs font-semibold">
                        {quantity}
                      </span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-xs"
                        onClick={() => onAdd(product.id)}
                        aria-label={`${t("products.increase")}: ${product.name}`}
                      >
                        <Plus className="size-3" aria-hidden="true" />
                      </Button>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        {entries.length > 0 && (
          <SheetFooter className="border-t border-border bg-muted/30 p-5">
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between text-muted-foreground">
                <span>{t("cart.subtotal")}</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-muted-foreground">
                <span>{t("cart.deliveryFee")}</span>
                <span className="font-medium text-primary">
                  {t("cart.free")}
                </span>
              </div>
              <Separator />
              <div className="flex items-center justify-between font-semibold text-foreground">
                <span>{t("cart.total")}</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={onClear}
                aria-label={t("cart.clear")}
                className="shrink-0 rounded-xl"
              >
                <Trash2 className="size-4" aria-hidden="true" />
              </Button>
              <Button
                type="button"
                onClick={handleCheckout}
                className="h-10 flex-1 rounded-xl font-semibold"
              >
                {t("cart.checkout")}
              </Button>
            </div>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  )
}
