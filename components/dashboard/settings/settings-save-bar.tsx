"use client"

import { Loader2, RotateCcw, Save } from "lucide-react"

import { Button } from "@/components/ui/button"
import useImports from "@/hooks/use-imports"
import { cn } from "@/lib/utils"

interface SettingsSaveBarProps {
  isDirty: boolean
  isSaving: boolean
  isUploadingMedia: boolean
  onDiscard: () => void
}

export function SettingsSaveBar({
  isDirty,
  isSaving,
  isUploadingMedia,
  onDiscard,
}: SettingsSaveBarProps) {
  const { tSettings } = useImports()

  if (!isDirty && !isSaving && !isUploadingMedia) {
    return null
  }

  return (
    <div
      role="region"
      aria-label={tSettings("page.unsavedChanges")}
      className={cn(
        "sticky bottom-20 z-20 mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card/95 px-4 py-3 shadow-lg backdrop-blur-md md:bottom-4"
      )}
    >
      <div className="flex items-center gap-2 text-sm">
        <span
          aria-hidden="true"
          className={cn(
            "size-2 rounded-full",
            isUploadingMedia ? "animate-pulse bg-amber-500" : "bg-primary"
          )}
        />
        <span className="font-medium text-foreground">
          {isUploadingMedia
            ? tSettings("preview.uploadInProgress")
            : tSettings("page.unsavedChanges")}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onDiscard}
          disabled={isSaving || isUploadingMedia}
          className="h-9 gap-1.5"
        >
          <RotateCcw className="size-3.5" aria-hidden="true" />
          <span>{tSettings("page.discard")}</span>
        </Button>

        <Button
          type="submit"
          size="sm"
          disabled={isSaving || isUploadingMedia}
          className="h-9 gap-1.5"
        >
          {isSaving ? (
            <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
          ) : (
            <Save className="size-3.5" aria-hidden="true" />
          )}
          <span>
            {isSaving ? tSettings("page.saving") : tSettings("page.saveChanges")}
          </span>
        </Button>
      </div>
    </div>
  )
}
