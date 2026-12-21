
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
      className="fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2 md:hidden"
    >
      <div className="mx-auto max-w-md">
        <div className="relative rounded-[2rem] border border-border/70 bg-background/85 p-2 shadow-[0_8px_35px_rgba(0,0,0,0.12)] backdrop-blur-2xl dark:shadow-[0_8px_35px_rgba(0,0,0,0.35)]">

          <ul className="grid grid-cols-5 items-center gap-1">
            {bottomNavLinks.map((link, index) => {
              const Icon = link.icon
              const isPrimarySlot = index === 0

              return (
                <li key={link.id} className="min-w-0">
                  <Link
                    href={link.href}
                    className={cn(
                      "group flex min-h-[3.75rem] flex-col items-center justify-center gap-1 rounded-2xl px-1 py-1.5 text-[10px] font-medium transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
                      isPrimarySlot
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    <span
                      className={cn(
                        "flex size-8 items-center justify-center rounded-xl transition-all duration-200",
                        isPrimarySlot
                          ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                          : "group-hover:scale-110"
                      )}
                    >
                      <Icon
                        className="size-[18px] shrink-0"
                        strokeWidth={isPrimarySlot ? 2.5 : 2}
                        aria-hidden="true"
                      />
                    </span>

                    <span className="max-w-full truncate leading-none">
                      {link.label}
                    </span>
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
                      aria-expanded={sheetOpen}
                      className={cn(
                        "flex min-h-[3.75rem] w-full flex-col items-center justify-center gap-1 rounded-2xl px-1 py-1.5 text-[10px] font-medium transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
                        sheetOpen
                          ? "bg-primary/10 text-primary"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      )}
                    />
                  }
                >
                  <span
                    className={cn(
                      "relative flex size-8 items-center justify-center rounded-xl transition-all",
                      sheetOpen && "bg-primary text-primary-foreground shadow-md"
                    )}
                  >
                    <LayoutGrid
                      className="size-[18px]"
                      strokeWidth={2}
                      aria-hidden="true"
                    />

                    {totalItems > 0 && (
                      <span
                        aria-hidden="true"
                        className="absolute -end-1 -top-1 size-2.5 rounded-full border-2 border-background bg-primary"
                      />
                    )}
                  </span>

                  <span className="max-w-full truncate leading-none">
                    {t("bottomNav.more")}
                  </span>
                </SheetTrigger>

                <SheetContent
                  side="bottom"
                  className="max-h-[85dvh] gap-0 rounded-t-[2rem] border-t border-border bg-background/95 px-0 pt-2 pb-[max(1rem,env(safe-area-inset-bottom))] shadow-2xl backdrop-blur-2xl"
                >
                  <div
                    aria-hidden="true"
                    className="mx-auto mb-2 h-1.5 w-12 rounded-full bg-muted-foreground/25"
                  />

                  <SheetHeader className="border-b border-border/70 px-5 pb-4 text-start">
                    <SheetTitle className="text-base font-bold">
                      {t("bottomNav.menuTitle")}
                    </SheetTitle>

                    <SheetDescription className="text-xs">
                      {t("bottomNav.menuDescription")}
                    </SheetDescription>
                  </SheetHeader>

                  <div className="flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-4">
                    <ul className="space-y-1.5">
                      {links.map((link) => {
                        const Icon = link.icon

                        return (
                          <li key={link.id}>
                            <Link
                              href={link.href}
                              onClick={() => setSheetOpen(false)}
                              className="flex min-h-12 items-center gap-3 rounded-2xl px-3.5 py-2.5 text-sm font-medium text-foreground transition-colors outline-none hover:bg-primary/5 hover:text-primary focus-visible:ring-2 focus-visible:ring-primary/50"
                            >
                              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                <Icon className="size-[18px]" aria-hidden="true" />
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
                      className="h-12 w-full justify-between rounded-2xl px-4 font-semibold shadow-sm"
                    >
                      <span className="flex items-center gap-2">
                        <ShoppingBag className="size-4" aria-hidden="true" />
                        {t("bottomNav.openBag")}
                      </span>

                      <Badge
                        variant="secondary"
                        className="min-w-7 justify-center rounded-full"
                      >
                        {totalItems}
                      </Badge>
                    </Button>

                    <Separator />

                    <div className="grid grid-cols-2 gap-2">
                      <ThemeSwitcher
                        variant="outline"
                        showLabel
                        className="h-11 w-full justify-center rounded-xl"
                      />

                      <LanguageSwitcher
                        variant="outline"
                        showIcon
                        className="h-11 w-full justify-center rounded-xl"
                      />
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}
