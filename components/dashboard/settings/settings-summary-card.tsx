"use client"

import {
  CheckCircle2,
  Clock,
  Globe,
  Mail,
  MessageCircle,
  Percent,
  Phone,
  ShieldAlert,
  Sparkles,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import useImports from "@/hooks/use-imports"
import { cn } from "@/lib/utils"
import type { Setting, SettingFormValues } from "@/types/settings"

interface SettingsSummaryCardProps {
  values: SettingFormValues
  settings?: Setting | null
  isDirty: boolean
}

export function SettingsSummaryCard({
  values,
  settings,
  isDirty,
}: SettingsSummaryCardProps) {
  const { tSettings, isArabic } = useImports()

  const primaryName = isArabic
    ? values.name_ar || values.name_en || tSettings("preview.unnamed")
    : values.name_en || values.name_ar || tSettings("preview.unnamed")

  const secondaryName = isArabic ? values.name_en : values.name_ar

  const formattedUpdatedAt = settings?.updatedAt
    ? new Intl.DateTimeFormat(isArabic ? "ar-EG" : "en-US", {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(new Date(settings.updatedAt))
    : tSettings("page.neverSaved")

  return (
    <Card className="border-border/80 shadow-xs lg:sticky lg:top-22">
      <CardHeader className="border-b border-border/60 pb-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="size-4 text-primary" aria-hidden="true" />
            <CardTitle className="text-sm font-semibold">
              {tSettings("preview.title")}
            </CardTitle>
          </div>
          <Badge variant={isDirty ? "secondary" : "outline"} className="text-[11px]">
            {isDirty ? tSettings("page.unsavedChanges") : tSettings("page.allSaved")}
          </Badge>
        </div>
        <CardDescription className="text-xs">
          {tSettings("preview.subtitle")}
        </CardDescription>
      </CardHeader>

      <CardContent className="grid gap-4 pt-1">
        {/* Brand card preview */}
        <div className="flex items-center gap-3 rounded-xl border border-border/70 bg-muted/30 p-3">
          <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border/80 bg-background p-1.5 shadow-2xs">
            {values.logo ? (
              <img
                src={values.logo}
                alt={primaryName}
                className="max-h-full max-w-full object-contain"
              />
            ) : (
              <Globe className="size-5 text-muted-foreground" aria-hidden="true" />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              {values.favicon && (
                <img
                  src={values.favicon}
                  alt=""
                  aria-hidden="true"
                  className="size-4 shrink-0 rounded-xs object-contain"
                />
              )}
              <p className="truncate text-sm font-semibold text-foreground">
                {primaryName}
              </p>
            </div>
            {secondaryName && (
              <p className="truncate text-xs text-muted-foreground">
                {secondaryName}
              </p>
            )}
          </div>
        </div>

        <p className="line-clamp-3 text-xs leading-relaxed text-muted-foreground">
          {values.description || tSettings("preview.noDescription")}
        </p>

        <Separator />

        {/* Status & Extra Ratio */}
        <div className="grid gap-2.5 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="text-muted-foreground">
              {tSettings("preview.status")}
            </span>
            <Badge
              variant={values.maintenance_mode ? "destructive" : "outline"}
              className={cn(
                "gap-1",
                !values.maintenance_mode &&
                  "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
              )}
            >
              {values.maintenance_mode ? (
                <ShieldAlert className="size-3" aria-hidden="true" />
              ) : (
                <CheckCircle2 className="size-3" aria-hidden="true" />
              )}
              <span>
                {values.maintenance_mode
                  ? tSettings("preview.maintenance")
                  : tSettings("preview.operational")}
              </span>
            </Badge>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <Percent className="size-3.5" aria-hidden="true" />
              <span>{tSettings("preview.extraRatio")}</span>
            </span>
            <span className="font-medium text-foreground">
              {values.order_extra_ratio
                ? `${values.order_extra_ratio}%`
                : tSettings("preview.notSet")}
            </span>
          </div>
        </div>

        <Separator />

        {/* Contact Quick List */}
        <div className="grid gap-2 text-xs">
          <p className="font-medium text-foreground">
            {tSettings("preview.contactChannels")}
          </p>

          <div className="flex items-center gap-2 text-muted-foreground">
            <Mail className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate" dir="ltr">
              {values.email || tSettings("preview.notSet")}
            </span>
          </div>

          <div className="flex items-center gap-2 text-muted-foreground">
            <Phone className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate" dir="ltr">
              {values.phone || tSettings("preview.notSet")}
            </span>
          </div>

          <div className="flex items-center gap-2 text-muted-foreground">
            <MessageCircle className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate" dir="ltr">
              {values.whatsapp || tSettings("preview.notSet")}
            </span>
          </div>
        </div>

        <Separator />

        <div className="flex items-center justify-between gap-2 text-[11px] text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Clock className="size-3" aria-hidden="true" />
            <span>{tSettings("page.lastUpdated")}</span>
          </span>
          <span className="truncate font-medium">{formattedUpdatedAt}</span>
        </div>
      </CardContent>
    </Card>
  )
}
