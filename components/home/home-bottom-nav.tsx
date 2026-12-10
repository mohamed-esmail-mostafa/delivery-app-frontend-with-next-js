"use client"

import { useState } from "react"
import Link from "next/link"
import { LayoutGrid, ShoppingBag } from "lucide-react"
import { useTranslation } from "react-i18next"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import LanguageSwitcher from "@/components/ui/language-switcher"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import ThemeSwitcher from "@/components/ui/theme-switcher"
import useHomeLinks from "@/hooks/use-home-links"
import { cn } from "@/lib/utils"

interface HomeBottomNavProps {
  totalItems: number
  onOpenCart: () => void
}

export default function HomeBottomNav({
  totalItems,
  onOpenCart,
}: HomeBottomNavProps) {
  const { t } = useTranslation("home")
  const { bottomNavLinks, links } = useHomeLinks()
  const [sheetOpen, setSheetOpen] = useState(false)

  return (
    <nav
      aria-label={t("bottomNav.ariaLabel")}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-lg md:hidden"
    >
      <ul className="mx-auto grid max-w-lg grid-cols-5 items-center gap-1">
        {bottomNavLinks.map((link, index) => {
          const Icon = link.icon
          const isPrimarySlot = index === 0

          return (
            <li key={link.id} className="min-w-0">
              <Link
                href={link.href}
                className={cn(
                  "flex min-h-11 min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-1.5 py-1.5 text-[11px] font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
                  isPrimarySlot
                    ? "font-semibold text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <span
                  className={cn(
                    "flex h-7 w-11 items-center justify-center rounded-full transition-colors",
                    isPrimarySlot
                      ? "bg-primary text-primary-foreground shadow-xs"
                      : "bg-transparent"
                  )}
                >
                  <Icon className="size-4 shrink-0" aria-hidden="true" />
                </span>
                <span className="max-w-full truncate">{link.label}</span>
              </Link>
            </li>
          )
        })}

        <li className="min-w-0">
          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger
              render={
                <button
                  type="button"
                  aria-label={t("bottomNav.more")}
                  className={cn(
                    "relative flex min-h-11 w-full min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-1.5 py-1.5 text-[11px] font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
                    sheetOpen
                      ? "font-semibold text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                />
              }
            >
              <span
                className={cn(
                  "relative flex h-7 w-11 items-center justify-center rounded-full transition-colors",
                  sheetOpen
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "bg-transparent"
                )}
              >
                <LayoutGrid className="size-4 shrink-0" aria-hidden="true" />
                {totalItems > 0 && (
                  <span
                    aria-hidden="true"
                    className="absolute end-1.5 -top-0.5 size-2 rounded-full bg-primary ring-2 ring-background"
                  />
                )}
              </span>
              <span className="max-w-full truncate">{t("bottomNav.more")}</span>
            </SheetTrigger>

            <SheetContent
              side="bottom"
              className="max-h-[85dvh] gap-0 rounded-t-2xl border-t border-border bg-background px-0 pt-2 pb-[max(1rem,env(safe-area-inset-bottom))]"
            >
              <div
                aria-hidden="true"
                className="mx-auto mb-1 h-1.5 w-10 rounded-full bg-primary/25"
              />

              <SheetHeader className="border-b border-border px-5 pb-3 text-start">
                <SheetTitle className="text-base font-semibold text-foreground">
                  {t("bottomNav.menuTitle")}
                </SheetTitle>
                <SheetDescription className="text-xs text-muted-foreground">
                  {t("bottomNav.menuDescription")}
                </SheetDescription>
              </SheetHeader>

              <div className="flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-4">
                <ul className="space-y-1">
                  {links.map((link) => {
                    const Icon = link.icon
                    return (
                      <li key={link.id}>
                        <Link
                          href={link.href}
                          onClick={() => setSheetOpen(false)}
                          className="flex min-h-12 items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-foreground transition-colors outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-primary/50"
                        >
                          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <Icon className="size-4" aria-hidden="true" />
                          </span>
                          <span className="min-w-0 flex-1 truncate">
                            {link.label}
                          </span>
                        </Link>
                      </li>
                    )
                  })}
                </ul>

                <Button
                  type="button"
                  onClick={() => {
                    setSheetOpen(false)
                    onOpenCart()
                  }}
                  className="h-11 w-full justify-between rounded-xl px-4 font-semibold"
                >
                  <span className="flex items-center gap-2">
                    <ShoppingBag className="size-4" aria-hidden="true" />
                    <span>{t("bottomNav.openBag")}</span>
                  </span>
                  <Badge variant="secondary" className="rounded-full">
                    {totalItems}
                  </Badge>
                </Button>

                <Separator />

                <div className="grid grid-cols-2 gap-2">
                  <ThemeSwitcher
                    variant="outline"
                    showLabel
                    className="h-10 w-full justify-center rounded-xl border-border/80 hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
                  />
                  <LanguageSwitcher
                    variant="outline"
                    showIcon
                    className="h-10 w-full justify-center rounded-xl border-border/80 hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
                  />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </li>
      </ul>
    </nav>
  )
}
