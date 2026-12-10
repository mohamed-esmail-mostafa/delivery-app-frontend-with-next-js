"use client"

import Link from "next/link"
import { Truck } from "lucide-react"
import { useTranslation } from "react-i18next"

import { cn } from "@/lib/utils"

interface DashboardBrandProps {
  collapsed?: boolean
  className?: string
}

export default function DashboardBrand({
  collapsed = false,
  className,
}: DashboardBrandProps) {
  const { t } = useTranslation("dashboard")

  return (
    <Link
      href="/dashboard"
      className={cn(
        "group flex min-w-0 items-center gap-2.5 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
        collapsed && "justify-center",
        className
      )}
    >
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm transition-transform group-hover:scale-[1.03]">
        <Truck className="size-4" aria-hidden="true" />
      </span>

      {!collapsed && (
        <span className="flex min-w-0 flex-col leading-tight">
          <span className="truncate text-sm font-semibold tracking-tight text-foreground">
            {t("brand.name")}
          </span>
          <span className="truncate text-[11px] text-muted-foreground">
            {t("brand.subtitle")}
          </span>
        </span>
      )}
    </Link>
  )
}
