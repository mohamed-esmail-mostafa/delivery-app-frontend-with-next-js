"use client"

import type { FormikProps } from "formik"
import { Loader2, Save } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { FormField } from "@/components/ui/form-field"
import ImagePicker from "@/components/ui/image-picker"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import useImports from "@/hooks/use-imports"
import type { StoreType, StoreTypeFormValues } from "@/types/store-type"

interface StoreTypeFormDialogProps {
  open: boolean
  editingItem: StoreType | null
  formik: FormikProps<StoreTypeFormValues>
  isSubmitting: boolean
  isUploadingImage: boolean
  onUploadingChange: (uploading: boolean) => void
  getFieldError: (field: keyof StoreTypeFormValues) => string | undefined
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void
  onClose: () => void
}

export function StoreTypeFormDialog({
  open,
  editingItem,
  formik,
  isSubmitting,
  isUploadingImage,
  onUploadingChange,
  getFieldError,
  onSubmit,
  onClose,
}: StoreTypeFormDialogProps) {
  const { tStoreTypes, tc } = useImports()
  const isEditing = Boolean(editingItem)
  const descriptionLength = formik.values.description.length

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose()
      }}
    >
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {isEditing
              ? tStoreTypes("form.editTitle")
              : tStoreTypes("form.createTitle")}
          </DialogTitle>
          <DialogDescription>
            {isEditing
              ? tStoreTypes("form.editDescription")
              : tStoreTypes("form.createDescription")}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={onSubmit} noValidate className="grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              id="store-type-name_ar"
              label={tStoreTypes("form.nameArLabel")}
              hint={tStoreTypes("form.nameArHint")}
              error={getFieldError("name_ar")}
              required
            >
              {(controlProps) => (
                <Input
                  {...controlProps}
                  name="name_ar"
                  dir="rtl"
                  autoFocus
                  maxLength={255}
                  disabled={isSubmitting}
                  value={formik.values.name_ar}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  placeholder={tStoreTypes("form.nameArPlaceholder")}
                />
              )}
            </FormField>

            <FormField
              id="store-type-name_en"
              label={tStoreTypes("form.nameEnLabel")}
              hint={tStoreTypes("form.nameEnHint")}
              error={getFieldError("name_en")}
              required
            >
              {(controlProps) => (
                <Input
                  {...controlProps}
                  name="name_en"
                  dir="ltr"
                  maxLength={255}
                  disabled={isSubmitting}
                  value={formik.values.name_en}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  placeholder={tStoreTypes("form.nameEnPlaceholder")}
                />
              )}
            </FormField>
          </div>

          <FormField
            id="store-type-description"
            label={tStoreTypes("form.descriptionLabel")}
            hint={`${tStoreTypes("form.descriptionHint")} (${descriptionLength}/1000)`}
            optionalLabel={tc("optional")}
            error={getFieldError("description")}
          >
            {(controlProps) => (
              <Textarea
                {...controlProps}
                name="description"
                rows={3}
                maxLength={1000}
                disabled={isSubmitting}
                value={formik.values.description}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder={tStoreTypes("form.descriptionPlaceholder")}
              />
            )}
          </FormField>

          <ImagePicker
            key={editingItem ? `edit-${editingItem.id}` : `create-${String(open)}`}
            id="store-type-image"
            label={tStoreTypes("form.imageLabel")}
            hint={tStoreTypes("form.imageHint")}
            folder="store-types"
            variant="cover"
            maxSizeMB={5}
            value={formik.values.image || null}
            publicId={formik.values.image_id || null}
            disabled={isSubmitting}
            error={getFieldError("image")}
            onUploadingChange={onUploadingChange}
            onChange={(value) => {
              void formik.setFieldValue("image", value?.url ?? "", true)
              void formik.setFieldValue("image_id", value?.publicId ?? "", true)
            }}
          />

          <DialogFooter className="mt-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isSubmitting}
            >
              {tStoreTypes("form.cancel")}
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting || isUploadingImage}
              className="gap-2"
            >
              {isSubmitting || isUploadingImage ? (
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              ) : (
                <Save className="size-4" aria-hidden="true" />
              )}
              <span>
                {isUploadingImage
                  ? tStoreTypes("form.waitingUpload")
                  : isSubmitting
                    ? isEditing
                      ? tStoreTypes("form.updating")
                      : tStoreTypes("form.creating")
                    : isEditing
                      ? tStoreTypes("form.updateSubmit")
                      : tStoreTypes("form.createSubmit")}
              </span>
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
