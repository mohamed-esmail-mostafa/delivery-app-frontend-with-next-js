"use client"

import { Building2 } from "lucide-react"
import type { FormikProps } from "formik"

import { FormField } from "@/components/ui/form-field"
import { Input } from "@/components/ui/input"
import { SettingSectionCard } from "@/components/ui/setting-section-card"
import { Textarea } from "@/components/ui/textarea"
import useImports from "@/hooks/use-imports"
import type { SettingFormValues } from "@/types/settings"

interface SettingsGeneralSectionProps {
  formik: FormikProps<SettingFormValues>
  getFieldError: (field: keyof SettingFormValues) => string | undefined
}

export function SettingsGeneralSection({
  formik,
  getFieldError,
}: SettingsGeneralSectionProps) {
  const { tSettings, tc } = useImports()

  return (
    <SettingSectionCard
      id="section-general"
      icon={Building2}
      title={tSettings("general.title")}
      description={tSettings("general.description")}
    >
      <div className="grid gap-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            id="setting-name_ar"
            label={tSettings("general.nameArLabel")}
            hint={tSettings("general.nameArHint")}
            error={getFieldError("name_ar")}
            required
          >
            {(controlProps) => (
              <Input
                {...controlProps}
                name="name_ar"
                type="text"
                dir="rtl"
                required
                autoComplete="organization"
                placeholder={tSettings("general.nameArPlaceholder")}
                value={formik.values.name_ar}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="h-10"
              />
            )}
          </FormField>

          <FormField
            id="setting-name_en"
            label={tSettings("general.nameEnLabel")}
            hint={tSettings("general.nameEnHint")}
            error={getFieldError("name_en")}
            optionalLabel={tc("optional")}
          >
            {(controlProps) => (
              <Input
                {...controlProps}
                name="name_en"
                type="text"
                dir="ltr"
                autoComplete="organization"
                placeholder={tSettings("general.nameEnPlaceholder")}
                value={formik.values.name_en}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="h-10"
              />
            )}
          </FormField>
        </div>

        <FormField
          id="setting-description"
          label={tSettings("general.descriptionLabel")}
          hint={tSettings("general.descriptionHint")}
          error={getFieldError("description")}
          optionalLabel={tc("optional")}
        >
          {(controlProps) => (
            <Textarea
              {...controlProps}
              name="description"
              rows={3}
              placeholder={tSettings("general.descriptionPlaceholder")}
              value={formik.values.description}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="min-h-24 resize-y"
            />
          )}
        </FormField>
      </div>
    </SettingSectionCard>
  )
}
