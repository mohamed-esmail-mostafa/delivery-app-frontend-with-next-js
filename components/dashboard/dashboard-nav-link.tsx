"use client"

import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import type { DashboardLink } from "@/hooks/common/use-dashboard-links"
import { cn } from "@/lib/utils"

interface DashboardNavLinkProps {
  link: DashboardLink
  isActive: boolean
  variant?: "sidebar" | "bottom" | "sheet"
  collapsed?: boolean
  tooltipSide?: "left" | "right"
  onNavigate?: () => void
}

export default function DashboardNavLink({
  link,
  isActive,
  variant = "sidebar",
  collapsed = false,
  tooltipSide = "right",
  onNavigate,
}: DashboardNavLinkProps) {
  const Icon = link.icon

  if (variant === "bottom") {
    return (
      <Link
        href={link.href}
        onClick={onNavigate}
        aria-current={isActive ? "page" : undefined}
        className={cn(
          "relative flex min-h-11 min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-1.5 py-1.5 text-[11px] font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
          isActive
            ? "font-semibold text-primary"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        <span
          className={cn(
            "relative flex h-7 w-11 items-center justify-center rounded-full transition-colors",
            isActive
              ? "bg-primary text-primary-foreground shadow-xs"
              : "bg-transparent"
          )}
        >
          <Icon className="size-4 shrink-0" aria-hidden="true" />
          {link.badge !== undefined && (
            <span
              aria-hidden="true"
              className={cn(
                "absolute end-1.5 -top-0.5 size-2 rounded-full ring-2 ring-background",
                isActive ? "bg-primary-foreground" : "bg-primary"
              )}
            />
          )}
        </span>
        <span className="max-w-full truncate">{link.label}</span>
      </Link>
    )
  }

  if (variant === "sheet") {
    return (
      <Link
        href={link.href}
        onClick={onNavigate}
        aria-current={isActive ? "page" : undefined}
        className={cn(
          "flex min-h-12 items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
          isActive
            ? "bg-primary text-primary-foreground shadow-xs"
            : "text-foreground hover:bg-muted"
        )}
      >
        <span
          className={cn(
            "flex size-8 shrink-0 items-center justify-center rounded-lg",
            isActive
              ? "bg-primary-foreground/15 text-primary-foreground"
              : "bg-primary/10 text-primary"
          )}
        >
          <Icon className="size-4" aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1 truncate">{link.label}</span>
        {link.badge !== undefined && (
          <Badge
            variant={isActive ? "secondary" : "default"}
            className="shrink-0"
          >
            {link.badge}
          </Badge>
        )}
      </Link>
    )
  }

  const sidebarContent = (
    <Link
      href={link.href}
      onClick={onNavigate}
      aria-current={isActive ? "page" : undefined}
      aria-label={collapsed ? link.label : undefined}
      className={cn(
        "group relative flex min-h-10 items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-all outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
        collapsed && "justify-center px-0",
        isActive
          ? "bg-primary text-primary-foreground shadow-xs"
          : "text-muted-foreground hover:bg-muted hover:text-foreground"
      )}
    >
      <Icon
        className={cn(
          "size-4 shrink-0 transition-transform group-hover:scale-105",
          isActive ? "text-primary-foreground" : "text-current"
        )}
        aria-hidden="true"
      />
      {!collapsed && (
        <>
          <span className="min-w-0 flex-1 truncate">{link.label}</span>
          {link.badge !== undefined && (
            <Badge
              variant={isActive ? "secondary" : "default"}
              className="h-5 shrink-0 px-1.5 text-[11px]"
            >
              {link.badge}
            </Badge>
          )}
        </>
      )}
    </Link>
  )

  if (collapsed) {
    return (
      <Tooltip>
        <TooltipTrigger render={sidebarContent} />
        <TooltipContent side={tooltipSide}>{link.label}</TooltipContent>
      </Tooltip>
    )
  }

  return sidebarContent
}
