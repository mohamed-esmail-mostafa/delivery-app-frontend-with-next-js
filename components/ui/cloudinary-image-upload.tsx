"use client"

import * as React from "react"
import {
  AlertCircle,
  CheckCircle2,
  Image as ImageIcon,
  Loader2,
  RefreshCw,
  Trash2,
  UploadCloud,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { FormField } from "@/components/ui/form-field"
import { uploadImage, type UploadedImage } from "@/lib/cloudinary"
import { cn } from "@/lib/utils"

export interface CloudinaryUploadValue {
  url: string
  publicId: string
}

export interface CloudinaryImageUploadLabels {
  uploading?: string
  dragAndDrop?: string
  replace?: string
  remove?: string
  hostedBadge?: string
  invalidFileType?: string
  fileTooLarge?: string
  uploadError?: string
  sizeHint?: string
}

export type CloudinaryImageVariant =
  | "logo"
  | "favicon"
  | "banner"
  | "square"
  | "cover"

export interface CloudinaryImageUploadProps {
  id: string
  label: string
  hint?: string
  value?: string | null
  publicId?: string | null
  folder?: string
  accept?: string
  maxSizeMB?: number
  variant?: CloudinaryImageVariant
  required?: boolean
  optionalLabel?: string
  disabled?: boolean
  error?: string
  labels?: CloudinaryImageUploadLabels
  onChange: (value: CloudinaryUploadValue | null, meta?: UploadedImage) => void
  onUploadingChange?: (uploading: boolean) => void
  className?: string
  previewClassName?: string
}

export function CloudinaryImageUpload({
  id,
  label,
  hint,
  value,
  publicId,
  folder = "uploads",
  accept = "image/png,image/jpeg,image/webp,image/svg+xml,image/x-icon,image/vnd.microsoft.icon",
  maxSizeMB = 5,
  variant = "logo",
  required = false,
  optionalLabel,
  disabled = false,
  error,
  labels,
  onChange,
  onUploadingChange,
  className,
  previewClassName,
}: CloudinaryImageUploadProps) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = React.useState(false)
  const [isUploading, setIsUploading] = React.useState(false)
  const [localPreview, setLocalPreview] = React.useState<string | null>(null)
  const [uploadErrorState, setUploadErrorState] = React.useState<{
    forValue: string | null
    message: string
  } | null>(null)
  const normalizedValue = value ?? null
  const uploadError =
    uploadErrorState && uploadErrorState.forValue === normalizedValue
      ? uploadErrorState.message
      : null

  const setUploadError = React.useCallback(
    (message: string | null) => {
      setUploadErrorState(
        message ? { forValue: normalizedValue, message } : null
      )
    },
    [normalizedValue]
  )

  const revokeLocalPreview = React.useCallback((url: string | null) => {
    if (url && url.startsWith("blob:")) {
      URL.revokeObjectURL(url)
    }
  }, [])

  React.useEffect(() => {
    return () => {
      revokeLocalPreview(localPreview)
    }
  }, [localPreview, revokeLocalPreview])

  const setUploadingState = React.useCallback(
    (next: boolean) => {
      setIsUploading(next)
      onUploadingChange?.(next)
    },
    [onUploadingChange]
  )

  const displaySrc = localPreview || value || null
  const combinedError = uploadError || error

  const handleFile = async (file: File | null) => {
    if (!file || disabled || isUploading) return

    setUploadError(null)

    if (!file.type.startsWith("image/")) {
      setUploadError(
        labels?.invalidFileType ??
          "Please select a valid image file (PNG, JPG, WEBP, SVG, ICO)."
      )
      return
    }

    const maxBytes = maxSizeMB * 1024 * 1024
    if (file.size > maxBytes) {
      setUploadError(
        labels?.fileTooLarge ?? `File exceeds the ${maxSizeMB}MB size limit.`
      )
      return
    }

    const objectUrl = URL.createObjectURL(file)
    revokeLocalPreview(localPreview)
    setLocalPreview(objectUrl)
    setUploadingState(true)

    try {
      const uploaded = await uploadImage(file, folder)
      onChange(
        {
          url: uploaded.url,
          publicId: uploaded.publicId,
        },
        uploaded
      )
      revokeLocalPreview(objectUrl)
      setLocalPreview(null)
    } catch (err) {
      revokeLocalPreview(objectUrl)
      setLocalPreview(null)
      const message =
        err instanceof Error
          ? err.message
          : (labels?.uploadError ?? "Image upload failed")
      setUploadError(message)
      console.log("Error Uploading Image: ",err);
    } finally {
      setUploadingState(false)
      if (inputRef.current) {
        inputRef.current.value = ""
      }
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null
    void handleFile(file)
  }

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    if (!disabled && !isUploading) {
      setIsDragging(true)
    }
  }

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
    if (disabled || isUploading) return
    const file = e.dataTransfer.files?.[0] ?? null
    void handleFile(file)
  }

  const handleRemove = () => {
    if (disabled || isUploading) return
    revokeLocalPreview(localPreview)
    setLocalPreview(null)
    setUploadError(null)
    onChange(null)
    if (inputRef.current) {
      inputRef.current.value = ""
    }
  }

  const openPicker = () => {
    if (!disabled && !isUploading) {
      inputRef.current?.click()
    }
  }

  const previewFrameClass =
    variant === "favicon"
      ? "size-20 rounded-xl p-2"
      : variant === "banner"
        ? "h-36 w-full rounded-xl p-2"
        : variant === "cover"
          ? "h-40 w-full rounded-xl sm:w-44"
          : variant === "square"
            ? "size-28 rounded-xl p-1.5"
            : "h-24 w-24 rounded-xl p-2 sm:h-28 sm:w-28"

  const imageFitClass =
    variant === "cover" ? "h-full w-full object-cover" : "max-h-full max-w-full object-contain"

  return (
    <FormField
      id={id}
      label={label}
      hint={hint}
      error={combinedError}
      required={required}
      optionalLabel={optionalLabel}
      className={className}
    >
      {(controlProps) => (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={cn(
            "relative rounded-xl border border-dashed bg-muted/25 p-3.5 transition-colors",
            isDragging && "border-primary bg-primary/5",
            !isDragging && "border-border hover:border-primary/45",
            combinedError && "border-destructive/70 bg-destructive/5",
            disabled && "pointer-events-none opacity-60"
          )}
        >
          <input
            ref={inputRef}
            id={controlProps.id}
            name={id}
            type="file"
            accept={accept}
            onChange={handleInputChange}
            disabled={disabled || isUploading}
            aria-invalid={controlProps["aria-invalid"]}
            aria-describedby={controlProps["aria-describedby"]}
            className="sr-only"
          />

          {displaySrc ? (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div
                className={cn(
                  "relative flex shrink-0 items-center justify-center overflow-hidden border border-border/80 bg-background/90 shadow-2xs",
                  previewFrameClass,
                  previewClassName
                )}
              >
                <img
                  src={displaySrc}
                  alt={label}
                  className={imageFitClass}
                />

                {isUploading && (
                  <div className="absolute inset-0 flex items-center justify-center bg-background/80 backdrop-blur-[2px]">
                    <Loader2
                      className="size-5 animate-spin text-primary"
                      aria-hidden="true"
                    />
                  </div>
                )}
              </div>

              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {isUploading ? (
                    <Badge variant="secondary" className="gap-1">
                      <Loader2 className="size-3 animate-spin" aria-hidden="true" />
                      <span>{labels?.uploading ?? "Uploading..."}</span>
                    </Badge>
                  ) : (
                    <Badge
                      variant="outline"
                      className="gap-1 border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                    >
                      <CheckCircle2 className="size-3" aria-hidden="true" />
                      <span>{labels?.hostedBadge ?? "Hosted on Cloudinary"}</span>
                    </Badge>
                  )}
                </div>

                {publicId && !isUploading && (
                  <p className="truncate font-mono text-[11px] text-muted-foreground">
                    {publicId}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={openPicker}
                    disabled={disabled || isUploading}
                    className="h-8 gap-1.5"
                  >
                    <RefreshCw className="size-3.5" aria-hidden="true" />
                    <span>{labels?.replace ?? "Replace"}</span>
                  </Button>

                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={handleRemove}
                    disabled={disabled || isUploading}
                    className="h-8 gap-1.5 text-destructive hover:bg-destructive/10 hover:text-destructive"
                  >
                    <Trash2 className="size-3.5" aria-hidden="true" />
                    <span>{labels?.remove ?? "Remove"}</span>
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={openPicker}
              disabled={disabled || isUploading}
              className="flex w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-lg py-5 text-center outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                {isUploading ? (
                  <Loader2 className="size-5 animate-spin" aria-hidden="true" />
                ) : variant === "favicon" ? (
                  <ImageIcon className="size-5" aria-hidden="true" />
                ) : (
                  <UploadCloud className="size-5" aria-hidden="true" />
                )}
              </div>
              <div className="space-y-0.5 px-2">
                <p className="text-sm font-medium text-foreground">
                  {isUploading
                    ? (labels?.uploading ?? "Uploading...")
                    : (labels?.dragAndDrop ?? "Drag & drop or click to upload")}
                </p>
                <p className="text-xs text-muted-foreground">
                  {labels?.sizeHint ?? `PNG, JPG, WEBP, SVG · ${maxSizeMB}MB max`}
                </p>
              </div>
            </button>
          )}

          {uploadError && (
            <span className="sr-only" role="status">
              <AlertCircle className="size-3.5" aria-hidden="true" />
              {uploadError}
            </span>
          )}
        </div>
      )}
    </FormField>
  )
}
