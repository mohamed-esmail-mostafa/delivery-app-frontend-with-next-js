"use client"

import { useMemo } from "react"
import { useTranslation } from "react-i18next"
import {
  Flame,
  Home,
  LayoutDashboard,
  LayoutGrid,
  type LucideIcon,
} from "lucide-react"

export interface HomeNavLink {
  id: string
  label: string
  href: string
  icon: LucideIcon
  showInBottomNav?: boolean
}

export default function useHomeLinks() {
  const { t } = useTranslation("home")

  const links = useMemo<HomeNavLink[]>(
    () => [
      {
        id: "home",
        label: t("bottomNav.home"),
        href: "#top",
        icon: Home,
        showInBottomNav: true,
      },
      {
        id: "categories",
        label: t("bottomNav.categories"),
        href: "#categories",
        icon: LayoutGrid,
        showInBottomNav: true,
      },
      {
        id: "popular",
        label: t("bottomNav.popular"),
        href: "#popular",
        icon: Flame,
        showInBottomNav: true,
      },
      {
        id: "dashboard",
        label: t("bottomNav.dashboard"),
        href: "/dashboard",
        icon: LayoutDashboard,
        showInBottomNav: true,
      },
    ],
    [t]
  )

  return {
    links,
    bottomNavLinks: links.filter((link) => link.showInBottomNav).slice(0, 4),
  }
}
