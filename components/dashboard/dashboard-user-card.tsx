"use client"

import { useTranslation } from "react-i18next"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

interface DashboardUserCardProps {
  compact?: boolean
  className?: string
}

export default function DashboardUserCard({
  compact = false,
  className,
}: DashboardUserCardProps) {
  const { t } = useTranslation("dashboard")

  return (
    <div
      className={cn(
        "flex min-w-0 items-center gap-3",
        compact && "justify-center",
        className
      )}
    >
      <Avatar className="ring-2 ring-primary/20">
        <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">
          {t("user.initials")}
        </AvatarFallback>
      </Avatar>

      {!compact && (
        <div className="min-w-0 flex-1 leading-tight">
          <p className="truncate text-sm font-medium text-foreground">
            {t("user.name")}
          </p>
          <p className="truncate text-xs text-muted-foreground">
            {t("user.role")}
          </p>
        </div>
      )}
    </div>
  )
}
