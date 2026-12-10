"use client"

import { Mail, MapPin, MessageCircle, Phone, PhoneCall } from "lucide-react"
import type { FormikProps } from "formik"

import { FormField } from "@/components/ui/form-field"
import { Input } from "@/components/ui/input"
import { SettingSectionCard } from "@/components/ui/setting-section-card"
import { Textarea } from "@/components/ui/textarea"
import useImports from "@/hooks/use-imports"
import type { SettingFormValues } from "@/types/settings"

interface SettingsContactSectionProps {
  formik: FormikProps<SettingFormValues>
  getFieldError: (field: keyof SettingFormValues) => string | undefined
}

export function SettingsContactSection({
  formik,
  getFieldError,
}: SettingsContactSectionProps) {
  const { tSettings, tc } = useImports()

  return (
    <SettingSectionCard
      id="section-contact"
      icon={PhoneCall}
      title={tSettings("contact.title")}
      description={tSettings("contact.description")}
    >
      <div className="grid gap-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            id="setting-email"
            label={tSettings("contact.emailLabel")}
            hint={tSettings("contact.emailHint")}
            error={getFieldError("email")}
            optionalLabel={tc("optional")}
          >
            {(controlProps) => (
              <div className="relative">
                <Mail
                  className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <Input
                  {...controlProps}
                  name="email"
                  type="email"
                  dir="ltr"
                  inputMode="email"
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder={tSettings("contact.emailPlaceholder")}
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className="h-10 ps-9"
                />
              </div>
            )}
          </FormField>

          <FormField
            id="setting-phone"
            label={tSettings("contact.phoneLabel")}
            hint={tSettings("contact.phoneHint")}
            error={getFieldError("phone")}
            optionalLabel={tc("optional")}
          >
            {(controlProps) => (
              <div className="relative">
                <Phone
                  className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <Input
                  {...controlProps}
                  name="phone"
                  type="tel"
                  dir="ltr"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder={tSettings("contact.phonePlaceholder")}
                  value={formik.values.phone}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className="h-10 ps-9"
                />
              </div>
            )}
          </FormField>
        </div>

        <FormField
          id="setting-whatsapp"
          label={tSettings("contact.whatsappLabel")}
          hint={tSettings("contact.whatsappHint")}
          error={getFieldError("whatsapp")}
          optionalLabel={tc("optional")}
        >
          {(controlProps) => (
            <div className="relative">
              <MessageCircle
                className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                {...controlProps}
                name="whatsapp"
                type="tel"
                dir="ltr"
                inputMode="tel"
                autoComplete="tel"
                placeholder={tSettings("contact.whatsappPlaceholder")}
                value={formik.values.whatsapp}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="h-10 ps-9"
              />
            </div>
          )}
        </FormField>

        <FormField
          id="setting-address"
          label={tSettings("contact.addressLabel")}
          hint={tSettings("contact.addressHint")}
          error={getFieldError("address")}
          optionalLabel={tc("optional")}
        >
          {(controlProps) => (
            <div className="relative">
              <MapPin
                className="pointer-events-none absolute start-3 top-3 size-4 text-muted-foreground"
                aria-hidden="true"
              />
              <Textarea
                {...controlProps}
                name="address"
                rows={2}
                autoComplete="street-address"
                placeholder={tSettings("contact.addressPlaceholder")}
                value={formik.values.address}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="min-h-18 resize-y ps-9"
              />
            </div>
          )}
        </FormField>
      </div>
    </SettingSectionCard>
  )
}
