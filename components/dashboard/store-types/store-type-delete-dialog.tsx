"use client"

import { Loader2, Trash2 } from "lucide-react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import useImports from "@/hooks/use-imports"
import type { StoreType } from "@/types/store-type"

interface StoreTypeDeleteDialogProps {
  item: StoreType | null
  displayName: string
  isDeleting: boolean
  onConfirm: () => void
  onClose: () => void
}

export function StoreTypeDeleteDialog({
  item,
  displayName,
  isDeleting,
  onConfirm,
  onClose,
}: StoreTypeDeleteDialogProps) {
  const { tStoreTypes } = useImports()

  return (
    <AlertDialog
      open={Boolean(item)}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose()
      }}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogMedia className="bg-destructive/10 text-destructive">
            <Trash2 aria-hidden="true" />
          </AlertDialogMedia>
          <AlertDialogTitle>
            {tStoreTypes("deleteDialog.title")}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {tStoreTypes("deleteDialog.description", { name: displayName })}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel autoFocus disabled={isDeleting}>
            {tStoreTypes("deleteDialog.cancel")}
          </AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            disabled={isDeleting}
            onClick={onConfirm}
            className="gap-2"
          >
            {isDeleting ? (
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            ) : (
              <Trash2 className="size-4" aria-hidden="true" />
            )}
            <span>
              {isDeleting
                ? tStoreTypes("deleteDialog.deleting")
                : tStoreTypes("deleteDialog.confirm")}
            </span>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
