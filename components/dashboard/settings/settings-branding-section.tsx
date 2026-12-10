"use client"

import { Palette } from "lucide-react"
import type { FormikProps } from "formik"

import {
  CloudinaryImageUpload,
  type CloudinaryUploadValue,
} from "@/components/ui/cloudinary-image-upload"
import { SettingSectionCard } from "@/components/ui/setting-section-card"
import useImports from "@/hooks/use-imports"
import type { SettingFormValues } from "@/types/settings"

interface SettingsBrandingSectionProps {
  formik: FormikProps<SettingFormValues>
  onUploadingChange: (field: string, uploading: boolean) => void
  disabled?: boolean
}

export function SettingsBrandingSection({
  formik,
  onUploadingChange,
  disabled = false,
}: SettingsBrandingSectionProps) {
  const { tSettings, tc } = useImports()

  const sharedLabels = {
    uploading: tSettings("branding.uploading"),
    dragAndDrop: tSettings("branding.dragAndDrop"),
    replace: tSettings("branding.replace"),
    remove: tSettings("branding.remove"),
    hostedBadge: tSettings("branding.hostedOnCloudinary"),
    invalidFileType: tSettings("branding.invalidFileType"),
    uploadError: tSettings("branding.uploadError"),
  }

  const handleAssetChange = (
    urlField: "logo" | "favicon",
    idField: "logo_id" | "favicon_id",
    value: CloudinaryUploadValue | null
  ) => {
    void formik.setFieldValue(urlField, value?.url ?? "", true)
    void formik.setFieldValue(idField, value?.publicId ?? "", true)
  }

  return (
    <SettingSectionCard
      id="section-branding"
      icon={Palette}
      title={tSettings("branding.title")}
      description={tSettings("branding.description")}
    >
      <div className="grid gap-5 md:grid-cols-2">
        <CloudinaryImageUpload
          id="setting-logo"
          label={tSettings("branding.logoLabel")}
          hint={tSettings("branding.logoHint")}
          optionalLabel={tc("optional")}
          folder="settings/logo"
          variant="logo"
          maxSizeMB={5}
          value={formik.values.logo || null}
          publicId={formik.values.logo_id || null}
          disabled={disabled}
          labels={{
            ...sharedLabels,
            fileTooLarge: tSettings("branding.fileTooLarge", { max: 5 }),
          }}
          onUploadingChange={(uploading) => onUploadingChange("logo", uploading)}
          onChange={(res) => handleAssetChange("logo", "logo_id", res)}
        />

        <CloudinaryImageUpload
          id="setting-favicon"
          label={tSettings("branding.faviconLabel")}
          hint={tSettings("branding.faviconHint")}
          optionalLabel={tc("optional")}
          folder="settings/favicon"
          variant="favicon"
          maxSizeMB={2}
          value={formik.values.favicon || null}
          publicId={formik.values.favicon_id || null}
          disabled={disabled}
          labels={{
            ...sharedLabels,
            fileTooLarge: tSettings("branding.fileTooLarge", { max: 2 }),
          }}
          onUploadingChange={(uploading) =>
            onUploadingChange("favicon", uploading)
          }
          onChange={(res) => handleAssetChange("favicon", "favicon_id", res)}
        />
      </div>
    </SettingSectionCard>
  )
}
