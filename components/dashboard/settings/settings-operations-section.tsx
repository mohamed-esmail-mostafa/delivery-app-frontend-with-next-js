"use client"

import { AlertTriangle, Percent, SlidersHorizontal, Wrench } from "lucide-react"
import type { FormikProps } from "formik"

import { Badge } from "@/components/ui/badge"
import { FormField } from "@/components/ui/form-field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { SettingSectionCard } from "@/components/ui/setting-section-card"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import useImports from "@/hooks/use-imports"
import { cn } from "@/lib/utils"
import type { SettingFormValues } from "@/types/settings"

interface SettingsOperationsSectionProps {
  formik: FormikProps<SettingFormValues>
  getFieldError: (field: keyof SettingFormValues) => string | undefined
}

export function SettingsOperationsSection({
  formik,
  getFieldError,
}: SettingsOperationsSectionProps) {
  const { tSettings, tc } = useImports()
  const isMaintenance = formik.values.maintenance_mode

  return (
    <SettingSectionCard
      id="section-operations"
      icon={SlidersHorizontal}
      title={tSettings("operations.title")}
      description={tSettings("operations.description")}
      action={
        <Badge
          variant={isMaintenance ? "destructive" : "outline"}
          className={cn(
            !isMaintenance &&
              "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
          )}
        >
          {isMaintenance
            ? tSettings("operations.maintenanceActiveBadge")
            : tSettings("operations.maintenanceLiveBadge")}
        </Badge>
      }
    >
      <div className="grid gap-5">
        <FormField
          id="setting-order_extra_ratio"
          label={tSettings("operations.extraRatioLabel")}
          hint={tSettings("operations.extraRatioHint")}
          error={getFieldError("order_extra_ratio")}
          optionalLabel={tc("optional")}
        >
          {(controlProps) => (
            <div className="relative max-w-xs">
              <Input
                {...controlProps}
                name="order_extra_ratio"
                type="text"
                dir="ltr"
                inputMode="decimal"
                placeholder={tSettings("operations.extraRatioPlaceholder")}
                value={formik.values.order_extra_ratio}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="h-10 pe-9"
              />
              <Percent
                className="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
            </div>
          )}
        </FormField>

        <div
          className={cn(
            "rounded-xl border p-4 transition-colors",
            isMaintenance
              ? "border-amber-500/40 bg-amber-500/5"
              : "border-border/80 bg-muted/25"
          )}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <div
                className={cn(
                  "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg",
                  isMaintenance
                    ? "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                    : "bg-muted text-muted-foreground"
                )}
              >
                <Wrench className="size-4" aria-hidden="true" />
              </div>

              <div className="space-y-1">
                <Label
                  htmlFor="setting-maintenance_mode"
                  className="cursor-pointer text-sm font-medium text-foreground"
                >
                  {tSettings("operations.maintenanceTitle")}
                </Label>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {tSettings("operations.maintenanceDescription")}
                </p>
              </div>
            </div>

            <Switch
              id="setting-maintenance_mode"
              checked={isMaintenance}
              onCheckedChange={(checked) => {
                void formik.setFieldValue("maintenance_mode", checked)
              }}
              aria-label={tSettings("operations.maintenanceTitle")}
            />
          </div>

          {isMaintenance && (
            <div
              role="status"
              className="mt-3 flex items-start gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-800 dark:text-amber-200"
            >
              <AlertTriangle
                className="mt-0.5 size-3.5 shrink-0"
                aria-hidden="true"
              />
              <span>{tSettings("operations.maintenanceWarning")}</span>
            </div>
          )}

          <div className="mt-4">
            <FormField
              id="setting-maintenance_message"
              label={tSettings("operations.maintenanceMessageLabel")}
              hint={tSettings("operations.maintenanceMessageHint")}
              error={getFieldError("maintenance_message")}
              optionalLabel={tc("optional")}
            >
              {(controlProps) => (
                <Textarea
                  {...controlProps}
                  name="maintenance_message"
                  rows={3}
                  placeholder={tSettings("operations.maintenanceMessagePlaceholder")}
                  value={formik.values.maintenance_message}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className="min-h-20 resize-y bg-background"
                />
              )}
            </FormField>
          </div>
        </div>
      </div>
    </SettingSectionCard>
  )
}
