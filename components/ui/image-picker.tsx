"use client"

import {
  CloudinaryImageUpload,
  type CloudinaryImageUploadLabels,
  type CloudinaryImageUploadProps,
  type CloudinaryImageVariant,
  type CloudinaryUploadValue,
} from "@/components/ui/cloudinary-image-upload"
import useImports from "@/hooks/use-imports"

export type ImagePickerValue = CloudinaryUploadValue
export type ImagePickerVariant = CloudinaryImageVariant

export interface ImagePickerProps
  extends Omit<CloudinaryImageUploadProps, "labels"> {
  labels?: CloudinaryImageUploadLabels
}

/**
 * Reusable Cloudinary-backed image picker with localized defaults,
 * drag-and-drop support, size/type validation, preview, and FormField integration.
 */
export function ImagePicker({
  maxSizeMB = 5,
  optionalLabel,
  required = false,
  labels,
  ...props
}: ImagePickerProps) {
  const { tc } = useImports()

  const resolvedLabels: CloudinaryImageUploadLabels = {
    uploading: tc("imagePicker.uploading"),
    dragAndDrop: tc("imagePicker.dragAndDrop"),
    replace: tc("imagePicker.replace"),
    remove: tc("imagePicker.remove"),
    hostedBadge: tc("imagePicker.hostedOnCloudinary"),
    invalidFileType: tc("imagePicker.invalidFileType"),
    fileTooLarge: tc("imagePicker.fileTooLarge", { max: maxSizeMB }),
    uploadError: tc("imagePicker.uploadError"),
    sizeHint: tc("imagePicker.sizeHint", { max: maxSizeMB }),
    ...labels,
  }

  return (
    <CloudinaryImageUpload
      maxSizeMB={maxSizeMB}
      required={required}
      optionalLabel={required ? undefined : (optionalLabel ?? tc("optional"))}
      labels={resolvedLabels}
      {...props}
    />
  )
}

export default ImagePicker
