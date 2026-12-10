"use client"

import Link from "next/link"
import { LayoutDashboard, MapPin, ShoppingBag, Truck } from "lucide-react"
import { useTranslation } from "react-i18next"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import LanguageSwitcher from "@/components/ui/language-switcher"
import ThemeSwitcher from "@/components/ui/theme-switcher"
import { Sheet } from "../ui/sheet"
import HomeSelectPlace from "./home-select-place"

interface HomeHeaderProps {
  totalItems: number
  onOpenCart: () => void
}

export default function HomeHeader({
  totalItems,
  onOpenCart,
}: HomeHeaderProps) {
  const { t } = useTranslation("home")

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 md:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
          >
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-xs">
              <Truck className="size-4" aria-hidden="true" />
            </span>
            <span className="hidden text-sm font-semibold tracking-tight text-foreground sm:inline">
              {t("header.brandName")}
            </span>
          </Link>

          <div className="flex min-w-0 items-center gap-2 rounded-xl border border-border bg-muted/40 px-3 py-1.5">
            <MapPin
              className="size-3.5 shrink-0 text-primary"
              aria-hidden="true"
            />
            <div className="min-w-0 leading-tight">
              <p className="truncate text-[10px] font-medium text-muted-foreground">
                {t("header.deliverTo")}
              </p>
              <p className="truncate text-xs font-semibold text-foreground">
                {t("header.address")}
              </p>
            </div>
          </div>
          <HomeSelectPlace />

          
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <Button
            variant="outline"
            size="sm"
            className="hidden h-8 rounded-lg border-border/80 hover:border-primary/40 hover:bg-primary/10 hover:text-primary md:inline-flex"
            render={<Link href="/dashboard" />}
          >
            <LayoutDashboard className="size-3.5" aria-hidden="true" />
            <span>{t("header.dashboard")}</span>
          </Button>

          <LanguageSwitcher
            variant="outline"
            size="sm"
            compact
            showIcon
            className="h-8 rounded-lg border-border/80 px-2.5 hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
          />

          <ThemeSwitcher
            variant="outline"
            size="icon-sm"
            className="size-8 rounded-lg border-border/80 hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
          />

          <Button
            type="button"
            variant={totalItems > 0 ? "default" : "outline"}
            size="sm"
            onClick={onOpenCart}
            aria-label={t("header.bag")}
            className="h-8 gap-1.5 rounded-lg px-2.5"
          >
            <ShoppingBag className="size-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{t("header.bag")}</span>
            {totalItems > 0 && (
              <Badge
                variant="secondary"
                className="h-4 min-w-4 rounded-full px-1 text-[10px] font-semibold"
              >
                {totalItems}
              </Badge>
            )}
          </Button>
        </div>
      </div>
    </header>
  )
}
