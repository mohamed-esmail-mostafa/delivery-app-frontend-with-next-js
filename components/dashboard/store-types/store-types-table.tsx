"use client"

import { ImageOff, Pencil, Trash2 } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import useImports from "@/hooks/use-imports"
import type { StoreType } from "@/types/store-type"

interface StoreTypesTableProps {
  items: StoreType[]
  getDisplayName: (item: StoreType) => string
  onEdit: (item: StoreType) => void
  onDelete: (item: StoreType) => void
}

export function StoreTypesTable({
  items,
  getDisplayName,
  onEdit,
  onDelete,
}: StoreTypesTableProps) {
  const { isArabic, tStoreTypes } = useImports()

  return (
    <Card className="overflow-hidden p-0">
      <Table>
        <TableCaption className="sr-only">
          {tStoreTypes("table.caption")}
        </TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-20 px-4">
              {tStoreTypes("table.image")}
            </TableHead>
            <TableHead className="px-4">{tStoreTypes("table.name")}</TableHead>
            <TableHead className="px-4">{tStoreTypes("table.slug")}</TableHead>
            <TableHead className="px-4">
              {tStoreTypes("table.description")}
            </TableHead>
            <TableHead className="px-4 text-end">
              {tStoreTypes("table.actions")}
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((item) => {
            const primaryName = getDisplayName(item)
            const secondaryName = isArabic ? item.name_en : item.name_ar

            return (
              <TableRow key={item.id}>
                <TableCell className="px-4 py-3">
                  <div className="flex size-12 items-center justify-center overflow-hidden rounded-lg border border-border/70 bg-muted/40">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={primaryName}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <ImageOff
                        className="size-4 text-muted-foreground"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                </TableCell>

                <TableCell className="px-4 py-3">
                  <div className="min-w-0">
                    <p className="font-medium text-foreground">{primaryName}</p>
                    {secondaryName && secondaryName !== primaryName && (
                      <p className="text-xs text-muted-foreground">
                        {secondaryName}
                      </p>
                    )}
                  </div>
                </TableCell>

                <TableCell className="px-4 py-3">
                  <Badge variant="outline" className="font-mono text-xs">
                    {item.slug}
                  </Badge>
                </TableCell>

                <TableCell className="max-w-xs px-4 py-3 whitespace-normal">
                  <p className="line-clamp-2 text-xs text-muted-foreground">
                    {item.description?.trim() ||
                      tStoreTypes("table.noDescription")}
                  </p>
                </TableCell>

                <TableCell className="px-4 py-3 text-end">
                  <div className="inline-flex items-center gap-1">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => onEdit(item)}
                      aria-label={tStoreTypes("card.editAria", {
                        name: primaryName,
                      })}
                    >
                      <Pencil className="size-4" aria-hidden="true" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => onDelete(item)}
                      aria-label={tStoreTypes("card.deleteAria", {
                        name: primaryName,
                      })}
                      className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </Card>
  )
}
