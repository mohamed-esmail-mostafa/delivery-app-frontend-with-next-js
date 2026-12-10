"use client"

import { useCallback, useMemo } from "react"
import { usePathname } from "next/navigation"
import { useTranslation } from "react-i18next"
import {
  BarChart3,
  LayoutDashboard,
  Package,
  Settings,
  Truck,
  Users,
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
        id: "overview",
        label: t("nav.overview"),
        href: "/dashboard",
        icon: LayoutDashboard,
        group: "main",
        showInBottomNav: true,
        exact: true,
      },
      {
        id: "orders",
        label: t("nav.orders"),
        href: "/dashboard/orders",
        icon: Package,
        group: "main",
        badge: 12,
        showInBottomNav: true,
      },
      {
        id: "deliveries",
        label: t("nav.deliveries"),
        href: "/dashboard/deliveries",
        icon: Truck,
        group: "main",
        showInBottomNav: true,
      },
      {
        id: "customers",
        label: t("nav.customers"),
        href: "/dashboard/customers",
        icon: Users,
        group: "management",
        showInBottomNav: true,
      },
      {
        id: "analytics",
        label: t("nav.analytics"),
        href: "/dashboard/analytics",
        icon: BarChart3,
        group: "management",
        showInBottomNav: false,
      },
      {
        id: "settings",
        label: t("nav.settings"),
        href: "/dashboard/settings",
        icon: Settings,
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
