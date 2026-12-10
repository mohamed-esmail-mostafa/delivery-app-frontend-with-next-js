"use client"

import { PanelLeftClose, PanelLeftOpen } from "lucide-react"
import { useTranslation } from "react-i18next"

import DashboardBrand from "@/components/dashboard/dashboard-brand"
import DashboardNavLink from "@/components/dashboard/dashboard-nav-link"
import DashboardUserCard from "@/components/dashboard/dashboard-user-card"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import useDashboardLinks from "@/hooks/use-dashboard-links"
import { cn } from "@/lib/utils"

interface DashboardSidebarProps {
  collapsed: boolean
  onToggleCollapse: () => void
  className?: string
}

export default function DashboardSidebar({
  collapsed,
  onToggleCollapse,
  className,
}: DashboardSidebarProps) {
  const { t, i18n } = useTranslation("dashboard")
  const { groupedLinks, isLinkActive } = useDashboardLinks()

  const isArabic = (i18n.resolvedLanguage || i18n.language || "ar").startsWith(
    "ar"
  )
  const tooltipSide = isArabic ? "left" : "right"

  return (
    <aside
      aria-label={t("brand.name")}
      className={cn(
        "sticky top-0 hidden h-dvh shrink-0 flex-col border-e border-border bg-card/70 backdrop-blur-sm transition-[width] duration-200 ease-out md:flex",
        collapsed ? "w-[4.5rem]" : "w-64",
        className
      )}
    >
      <div
        className={cn(
          "flex h-16 shrink-0 items-center border-b border-border px-3",
          collapsed ? "justify-center" : "justify-between gap-2 px-4"
        )}
      >
        {!collapsed && <DashboardBrand />}

        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          onClick={onToggleCollapse}
          aria-label={
            collapsed ? t("header.expandSidebar") : t("header.collapseSidebar")
          }
          aria-expanded={!collapsed}
          className="text-muted-foreground hover:bg-primary/10 hover:text-primary"
        >
          {collapsed ? (
            <PanelLeftOpen
              className="size-4 rtl:rotate-180"
              aria-hidden="true"
            />
          ) : (
            <PanelLeftClose
              className="size-4 rtl:rotate-180"
              aria-hidden="true"
            />
          )}
        </Button>
      </div>

      <nav
        aria-label={t("brand.subtitle")}
        className="flex-1 space-y-5 overflow-y-auto overscroll-contain p-3"
      >
        {groupedLinks.map((group) => (
          <div key={group.id} className="space-y-1.5">
            {!collapsed ? (
              <p className="px-3 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                {group.label}
              </p>
            ) : (
              <Separator className="mx-auto my-2 w-6" />
            )}

            <ul className="space-y-1">
              {group.items.map((link) => (
                <li key={link.id}>
                  <DashboardNavLink
                    link={link}
                    isActive={isLinkActive(link.href, link.exact)}
                    collapsed={collapsed}
                    tooltipSide={tooltipSide}
                  />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <div className="shrink-0 border-t border-border p-3">
        <div
          className={cn(
            "rounded-xl bg-muted/50 p-2.5",
            collapsed && "flex justify-center p-2"
          )}
        >
          <DashboardUserCard compact={collapsed} />
        </div>
      </div>
    </aside>
  )
}
