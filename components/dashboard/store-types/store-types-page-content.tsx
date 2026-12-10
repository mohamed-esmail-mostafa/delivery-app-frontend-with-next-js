"use client"

import { useMemo, useState } from "react"
import {
  AlertCircle,
  LayoutGrid,
  List,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Store,
} from "lucide-react"

import { StoreTypeDeleteDialog } from "@/components/dashboard/store-types/store-type-delete-dialog"
import { StoreTypeFormDialog } from "@/components/dashboard/store-types/store-type-form-dialog"
import { StoreTypesGrid } from "@/components/dashboard/store-types/store-types-grid"
import { StoreTypesSkeleton } from "@/components/dashboard/store-types/store-types-skeleton"
import { StoreTypesTable } from "@/components/dashboard/store-types/store-types-table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import PageHeader from "@/components/ui/page-header"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import usePlaces from "@/hooks/places/use-places"
import useStoreTypesAdmin from "@/hooks/store-types/use-store-types-admin"
import useImports from "@/hooks/use-imports"
import { cn } from "@/lib/utils"
import type { Place } from "@/types/place"

type ViewMode = "grid" | "table"

export default function StoreTypesPageContent() {
  const { tStoreTypes } = useImports()
  const [viewMode, setViewMode] = useState<ViewMode>("grid")
  const { data: places = [] } = usePlaces()

  const {
    storeTypes,
    filteredStoreTypes,
    isLoading,
    isFetching,
    isError,
    refetch,
    searchQuery,
    setSearchQuery,
    placeFilter,
    setPlaceFilter,
    resetFilters,
    formOpen,
    editingStoreType,
    deletingStoreType,
    isSubmitting,
    isDeleting,
    isUploadingImage,
    setIsUploadingImage,
    formik,
    getFieldError,
    getDisplayName,
    openCreateDialog,
    openEditDialog,
    closeFormDialog,
    openDeleteDialog,
    closeDeleteDialog,
    confirmDelete,
    handleFormSubmit,
  } = useStoreTypesAdmin()

  const hasActiveFilters =
    searchQuery.trim().length > 0 || placeFilter !== "all"

  const selectedPlaceLabel = useMemo(() => {
    if (placeFilter === "all") return tStoreTypes("filters.allPlaces")
    const found = (places as Place[]).find((p) => p.id === placeFilter)
    return found?.name ?? tStoreTypes("filters.allPlaces")
  }, [placeFilter, places, tStoreTypes])

  return (
    <div className="grid gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <PageHeader
          icon={
            <Store
              className="size-5 text-primary-foreground"
              aria-hidden="true"
            />
          }
          title={tStoreTypes("page.title")}
          subtitle={tStoreTypes("page.subtitle")}
        />

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => void refetch()}
            disabled={isFetching}
            className="h-9 gap-2"
          >
            <RefreshCw
              className={cn("size-4", isFetching && "animate-spin")}
              aria-hidden="true"
            />
            <span>{tStoreTypes("page.refresh")}</span>
          </Button>

          <Button
            type="button"
            onClick={openCreateDialog}
            className="h-9 gap-2 px-4"
          >
            <Plus className="size-4" aria-hidden="true" />
            <span>{tStoreTypes("page.addAction")}</span>
          </Button>
        </div>
      </div>

      <search aria-label={tStoreTypes("filters.searchLabel")}>
        <Card className="p-3 sm:p-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1 sm:max-w-sm">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <Input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={tStoreTypes("filters.searchPlaceholder")}
                  aria-label={tStoreTypes("filters.searchLabel")}
                  className="h-9 pl-9"
                />
              </div>

              {(places as Place[]).length > 0 && (
                <Select
                  value={String(placeFilter)}
                  onValueChange={(value) => {
                    if (!value || value === "all") {
                      setPlaceFilter("all")
                    } else {
                      setPlaceFilter(Number(value))
                    }
                  }}
                >
                  <SelectTrigger
                    className="h-9 w-full sm:w-48"
                    aria-label={tStoreTypes("filters.placeLabel")}
                  >
                    <SelectValue>{selectedPlaceLabel}</SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">
                      {tStoreTypes("filters.allPlaces")}
                    </SelectItem>
                    {(places as Place[]).map((place) => (
                      <SelectItem key={place.id} value={String(place.id)}>
                        {place.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}

              {hasActiveFilters && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={resetFilters}
                  className="h-9 gap-1.5 self-start sm:self-auto"
                >
                  <RotateCcw className="size-3.5" aria-hidden="true" />
                  <span>{tStoreTypes("filters.reset")}</span>
                </Button>
              )}
            </div>

            <div className="flex items-center justify-between gap-3 md:justify-end">
              {!isLoading && !isError && (
                <Badge variant="secondary" className="h-7 px-2.5 text-xs">
                  {hasActiveFilters
                    ? tStoreTypes("page.filteredCount", {
                        shown: filteredStoreTypes.length,
                        total: storeTypes.length,
                      })
                    : tStoreTypes("page.totalCount", {
                        count: storeTypes.length,
                      })}
                </Badge>
              )}

              <div className="inline-flex items-center rounded-lg border border-border bg-muted/40 p-0.5">
                <Button
                  type="button"
                  variant={viewMode === "grid" ? "secondary" : "ghost"}
                  size="icon-sm"
                  aria-pressed={viewMode === "grid"}
                  aria-label={tStoreTypes("filters.viewGrid")}
                  onClick={() => setViewMode("grid")}
                >
                  <LayoutGrid className="size-4" aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  variant={viewMode === "table" ? "secondary" : "ghost"}
                  size="icon-sm"
                  aria-pressed={viewMode === "table"}
                  aria-label={tStoreTypes("filters.viewTable")}
                  onClick={() => setViewMode("table")}
                >
                  <List className="size-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </search>

      {isLoading ? (
        <StoreTypesSkeleton />
      ) : isError ? (
        <Card className="mx-auto w-full max-w-lg border-destructive/40">
          <CardContent className="flex flex-col items-center gap-4 py-10 text-center">
            <div className="flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
              <AlertCircle className="size-6" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <h2 className="text-base font-semibold text-foreground">
                {tStoreTypes("states.loadErrorTitle")}
              </h2>
              <p className="text-sm text-muted-foreground">
                {tStoreTypes("states.loadErrorDescription")}
              </p>
            </div>
            <Button
              type="button"
              onClick={() => void refetch()}
              className="gap-2"
            >
              <RefreshCw className="size-4" aria-hidden="true" />
              <span>{tStoreTypes("states.retry")}</span>
            </Button>
          </CardContent>
        </Card>
      ) : filteredStoreTypes.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-4 py-14 text-center">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Store className="size-7" aria-hidden="true" />
            </div>
            <div className="max-w-md space-y-1">
              <h2 className="text-base font-semibold text-foreground">
                {hasActiveFilters
                  ? tStoreTypes("states.noResultsTitle")
                  : tStoreTypes("states.emptyTitle")}
              </h2>
              <p className="text-sm text-muted-foreground">
                {hasActiveFilters
                  ? tStoreTypes("states.noResultsDescription")
                  : tStoreTypes("states.emptyDescription")}
              </p>
            </div>
            {hasActiveFilters ? (
              <Button
                type="button"
                variant="outline"
                onClick={resetFilters}
                className="gap-2"
              >
                <RotateCcw className="size-4" aria-hidden="true" />
                <span>{tStoreTypes("filters.reset")}</span>
              </Button>
            ) : (
              <Button
                type="button"
                onClick={openCreateDialog}
                className="gap-2"
              >
                <Plus className="size-4" aria-hidden="true" />
                <span>{tStoreTypes("page.addAction")}</span>
              </Button>
            )}
          </CardContent>
        </Card>
      ) : viewMode === "grid" ? (
        <StoreTypesGrid
          items={filteredStoreTypes}
          getDisplayName={getDisplayName}
          onEdit={openEditDialog}
          onDelete={openDeleteDialog}
        />
      ) : (
        <StoreTypesTable
          items={filteredStoreTypes}
          getDisplayName={getDisplayName}
          onEdit={openEditDialog}
          onDelete={openDeleteDialog}
        />
      )}

      <StoreTypeFormDialog
        open={formOpen}
        editingItem={editingStoreType}
        formik={formik}
        isSubmitting={isSubmitting}
        isUploadingImage={isUploadingImage}
        onUploadingChange={setIsUploadingImage}
        getFieldError={getFieldError}
        onSubmit={handleFormSubmit}
        onClose={closeFormDialog}
      />

      <StoreTypeDeleteDialog
        item={deletingStoreType}
        displayName={deletingStoreType ? getDisplayName(deletingStoreType) : ""}
        isDeleting={isDeleting}
        onConfirm={() => void confirmDelete()}
        onClose={closeDeleteDialog}
      />
    </div>
  )
}
