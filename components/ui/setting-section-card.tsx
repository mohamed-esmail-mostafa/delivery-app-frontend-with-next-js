"use client"

import * as React from "react"
import type { LucideIcon } from "lucide-react"

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface SettingSectionCardProps {
  id?: string
  icon: LucideIcon
  title: string
  description?: string
  action?: React.ReactNode
  children: React.ReactNode
  className?: string
  contentClassName?: string
}

export function SettingSectionCard({
  id,
  icon: Icon,
  title,
  description,
  action,
  children,
  className,
  contentClassName,
}: SettingSectionCardProps) {
  const headingId = id ? `${id}-heading` : undefined

  return (
    <section id={id} aria-labelledby={headingId}>
      <Card className={cn("border-border/80 shadow-xs", className)}>
        <CardHeader className="border-b border-border/60 pb-4">
          <div className="flex items-start gap-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/15">
              <Icon className="size-4" aria-hidden="true" />
            </div>
            <div className="min-w-0 space-y-0.5">
              <CardTitle id={headingId} className="text-base font-semibold">
                {title}
              </CardTitle>
              {description && (
                <CardDescription className="text-xs leading-relaxed sm:text-sm">
                  {description}
                </CardDescription>
              )}
            </div>
          </div>
          {action && <CardAction>{action}</CardAction>}
        </CardHeader>

        <CardContent className={cn("pt-1", contentClassName)}>
          {children}
        </CardContent>
      </Card>
    </section>
  )
}
