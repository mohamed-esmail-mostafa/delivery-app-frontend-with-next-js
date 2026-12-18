"use client"

import Link from "next/link"
import { Bell, LogOut, Search, Settings, User } from "lucide-react"
import { useTranslation } from "react-i18next"

import DashboardBrand from "@/components/dashboard/dashboard-brand"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import LanguageSwitcher from "@/components/ui/language-switcher"
import ThemeSwitcher from "@/components/ui/theme-switcher"
import useDashboardLinks from "@/hooks/common/use-dashboard-links"
import { cn } from "@/lib/utils"
import AuthMenu from "@/components/ui/auth-menu"

interface DashboardHeaderProps {
  className?: string
}

export default function DashboardHeader({ className }: DashboardHeaderProps) {
  const { t } = useTranslation("dashboard")
  const { activeLink } = useDashboardLinks()

  return (
    <header
      className={cn(
        "sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-border bg-background/85 px-4 backdrop-blur-md md:px-6",
        className
      )}
    >
      <div className="flex min-w-0 items-center gap-3">
        <div className="md:hidden">
          <DashboardBrand />
        </div>

        <div className="hidden min-w-0 items-center gap-2 md:flex">
          <span
            aria-hidden="true"
            className="h-5 w-1 rounded-full bg-primary"
          />
          <h1 className="truncate text-base font-semibold tracking-tight text-foreground">
            {activeLink?.label ?? t("nav.overview")}
          </h1>
        </div>
      </div>

      <div className="hidden max-w-sm flex-1 lg:flex">
        <div className="relative w-full">
          <Search
            className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            placeholder={t("header.searchPlaceholder")}
            aria-label={t("header.searchPlaceholder")}
            className="h-9 rounded-xl border-border/80 bg-muted/40 ps-9 focus-visible:border-primary focus-visible:ring-primary/25"
          />
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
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

        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                aria-label={t("header.notifications")}
                className="relative size-8 rounded-lg border-border/80 hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
              />
            }
          >
            <Bell className="size-4" aria-hidden="true" />
            <span
              aria-hidden="true"
              className="absolute end-1.5 top-1.5 size-1.5 rounded-full bg-primary"
            />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-64 p-2">
            <DropdownMenuLabel className="text-xs font-semibold text-foreground">
              {t("header.notifications")}
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <p className="px-2 py-4 text-center text-xs text-muted-foreground">
              {t("header.noNotifications")}
            </p>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={t("user.name")}
                className="size-8 rounded-full p-0 hover:ring-2 hover:ring-primary/30"
              />
            }
          >
            <Avatar size="sm" className="ring-1 ring-primary/25">
              <AvatarFallback className="bg-primary/10 text-[11px] font-semibold text-primary">
                {t("user.initials")}
              </AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 p-1.5">
            <DropdownMenuGroup>
              <DropdownMenuLabel className="flex flex-col gap-0.5 px-2 py-1.5">
                <span className="text-sm font-medium text-foreground">
                  {t("user.name")}
                </span>
                <span className="text-xs font-normal text-muted-foreground">
                  {t("user.role")}
                </span>
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem render={<Link href="/dashboard" />}>
              <User className="size-4 text-primary" aria-hidden="true" />
              <span>{t("user.profile")}</span>
            </DropdownMenuItem>
            <DropdownMenuItem render={<Link href="/dashboard/settings" />}>
              <Settings className="size-4 text-primary" aria-hidden="true" />
              <span>{t("user.preferences")}</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
              <LogOut className="size-4" aria-hidden="true" />
              <span>{t("user.logout")}</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu> */}
        <AuthMenu />
      </div>
    </header>
  )
}
