"use client"

import { ImageOff, Pencil, Trash2 } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import useImports from "@/hooks/use-imports"
import type { StoreType } from "@/types/store-type"

interface StoreTypesGridProps {
  items: StoreType[]
  getDisplayName: (item: StoreType) => string
  onEdit: (item: StoreType) => void
  onDelete: (item: StoreType) => void
}

export function StoreTypesGrid({
  items,
  getDisplayName,
  onEdit,
  onDelete,
}: StoreTypesGridProps) {
  const { isArabic, tStoreTypes, tc } = useImports()

  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((item) => {
        const primaryName = getDisplayName(item)
        const secondaryName = isArabic ? item.name_en : item.name_ar

        return (
          <li key={item.id}>
            <Card className="group flex h-full flex-col overflow-hidden p-0 transition-shadow hover:shadow-md">
              <div className="relative aspect-16/10 w-full overflow-hidden border-b border-border/60 bg-muted/40">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={primaryName}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 text-muted-foreground/70">
                    <ImageOff className="size-7" aria-hidden="true" />
                    <span className="text-xs">
                      {tStoreTypes("card.noImage")}
                    </span>
                  </div>
                )}

                <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
                  <Badge
                    variant="secondary"
                    className="bg-background/85 font-mono text-[11px] backdrop-blur-xs"
                  >
                    #{item.id}
                  </Badge>
                </div>
              </div>

              <CardContent className="flex flex-1 flex-col justify-between gap-4 p-4">
                <div className="space-y-2">
                  <div className="space-y-0.5">
                    <h2 className="truncate text-base font-semibold text-foreground">
                      {primaryName}
                    </h2>
                    {secondaryName && secondaryName !== primaryName && (
                      <p className="truncate text-xs text-muted-foreground">
                        {secondaryName}
                      </p>
                    )}
                  </div>

                  {item.slug && (
                    <Badge
                      variant="outline"
                      className="max-w-full truncate font-mono text-[11px] text-muted-foreground"
                    >
                      {item.slug}
                    </Badge>
                  )}

                  <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                    {item.description?.trim() ||
                      tStoreTypes("table.noDescription")}
                  </p>
                </div>

                <div className="flex items-center justify-end gap-2 border-t border-border/60 pt-3">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => onEdit(item)}
                    aria-label={tStoreTypes("card.editAria", {
                      name: primaryName,
                    })}
                    className="h-8 gap-1.5"
                  >
                    <Pencil className="size-3.5" aria-hidden="true" />
                    <span>{tc("edit")}</span>
                  </Button>

                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => onDelete(item)}
                    aria-label={tStoreTypes("card.deleteAria", {
                      name: primaryName,
                    })}
                    className="h-8 gap-1.5 text-destructive hover:bg-destructive/10 hover:text-destructive"
                  >
                    <Trash2 className="size-3.5" aria-hidden="true" />
                    <span>{tc("delete")}</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </li>
        )
      })}
    </ul>
  )
}
