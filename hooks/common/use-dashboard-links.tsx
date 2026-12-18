"use client"

import { useCallback, useMemo } from "react"
import { usePathname } from "next/navigation"
import { useTranslation } from "react-i18next"
import {
  BarChart3,
  Image,
  LayoutDashboard,
  Package,
  Settings,
  Store,
  Truck,
  Users,
  Users2,
  type LucideIcon,
} from "lucide-react"

export type DashboardLinkGroupKey = "main" | "management"

export interface DashboardLink {
  id: string
  label: string
  href: string
  icon: LucideIcon
  group: DashboardLinkGroupKey
  badge?: string | number
  showInBottomNav?: boolean
  exact?: boolean
}

export interface DashboardLinkGroup {
  id: DashboardLinkGroupKey
  label: string
  items: DashboardLink[]
}

export default function useDashboardLinks() {
  const pathname = usePathname()
  const { t } = useTranslation("dashboard")

  const isLinkActive = useCallback(
    (href: string, exact = false) => {
      if (!pathname) return false
      if (exact) return pathname === href
      return pathname === href || pathname.startsWith(`${href}/`)
    },
    [pathname]
  )

  const links = useMemo<DashboardLink[]>(
    () => [
     
     
      {
        id: "store-types",
        label: t("nav.store-types"),
        href: "/dashboard/store-types",
        icon: BarChart3,
        group: "management",
        showInBottomNav: false,
      },
      {
        id: "places",
        label: t("nav.places"),
        href: "/dashboard/places",
        icon: BarChart3,
        group: "management",
        showInBottomNav: false,
      },
      {
        id: "categories",
        label: t("nav.categories"),
        href: "/dashboard/categories",
        icon: BarChart3,
        group: "management",
        showInBottomNav: true,
      },
      {
        id: "stores",
        label: t("nav.stores"),
        href: "/dashboard/stores",
        icon: Store,
        group: "management",
        showInBottomNav: false,
      },
      {
        id: "settings",
        label: t("nav.settings"),
        href: "/dashboard/settings",
        icon: Settings,
        group: "management",
        showInBottomNav: true,
      },
      {
        id: "media",
        label: t("nav.media"),
        href: "/dashboard/media",
        icon: Image,
        group: "management",
        showInBottomNav: false,
      },
      {
        id: "users",
        label: t("nav.users"),
        href: "/dashboard/users",
        icon: Users2,
        group: "management",
        showInBottomNav: false,
      },
    ],
    [t]
  )

  const groupedLinks = useMemo<DashboardLinkGroup[]>(() => {
    const groups: DashboardLinkGroupKey[] = ["main", "management"]
    return groups
      .map((groupId) => ({
        id: groupId,
        label: t(`nav.groups.${groupId}`),
        items: links.filter((link) => link.group === groupId),
      }))
      .filter((group) => group.items.length > 0)
  }, [links, t])

  const bottomNavLinks = useMemo(
    () => links.filter((link) => link.showInBottomNav).slice(0, 4),
    [links]
  )

  const secondaryLinks = useMemo(
    () => links.filter((link) => !bottomNavLinks.some((b) => b.id === link.id)),
    [links, bottomNavLinks]
  )

  const activeLink = useMemo(
    () => links.find((link) => isLinkActive(link.href, link.exact)),
    [links, isLinkActive]
  )

  return {
    links,
    groupedLinks,
    bottomNavLinks,
    secondaryLinks,
    activeLink,
    isLinkActive,
  }
}
