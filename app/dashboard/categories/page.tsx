'use client'
import CategoryDialog from '@/components/dashboard/categories/category-dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Loading from '@/components/ui/loading'
import PageHeader from '@/components/ui/page-header'
import useCategories from '@/hooks/categories/use-categories'
import useStoreTypes from '@/hooks/store-types/use-store-types'
import useImports from '@/hooks/use-imports'
import { Category } from '@/types/category'
import { Layers, Pencil, Plus, RefreshCw, Search, Trash2 } from 'lucide-react'
import React, { useMemo, useState } from 'react'

export default function categories_page() {
  const { data: categories = [], isLoading, error, refetch, isError, isFetching } = useCategories()
  const { tCategories, isArabic } = useImports()
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const { data: storeTypes = [],refetch: refetchStoreTypes } = useStoreTypes()

  const [search, setSearch] = useState("");
  const filteredCategories = useMemo(() => {
    return categories.filter((category: any) =>
      category.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [categories, search]);

  return (
    <div>
      <PageHeader title={tCategories("title")} subtitle={tCategories("subtitle")}>
        <Button
          onClick={() => {
            setSelectedCategory(null);
            setDialogOpen(true);
          }}
        >
          <Plus className="h-4 w-4" />
          {tCategories("add")}
        </Button>


      </PageHeader>


      {/* Search */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search
            className={`absolute top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground ${isArabic ? "right-3" : "left-3"
              }`}
          />

          <Input
            placeholder={tCategories("search")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={isArabic ? "pr-9" : "pl-9"}
          />
        </div>

        <Button
          variant="outline"
          onClick={() => refetch()}
          disabled={isFetching}
        >
          <RefreshCw
            className={`h-4 w-4 ${isFetching ? "animate-spin" : ""
              }`}
          />

          <span className="hidden sm:inline">
            {tCategories("refresh")}
          </span>
        </Button>
      </div>

      {/* Total */}
      <div className="rounded-xl border bg-card p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">
              {tCategories("total")}
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              {categories.length}
            </h2>
          </div>

          <Layers className="h-8 w-8 text-primary" />
        </div>
      </div>

      {isLoading && (
        <Loading />
      )}

      {isError && !isLoading && (
        <div className="rounded-xl border p-10 text-center">
          <p className="mb-4 text-muted-foreground">
            {tCategories("error")}
          </p>

          <Button variant="outline" onClick={() => refetch()}>
            {tCategories("tryAgain")}
          </Button>
        </div>
      )}

      {/* Grid */}
      {!isLoading && !isError && (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {filteredCategories.map((category: any) => (
            <div
              key={category.id}
              className="group overflow-hidden rounded-xl border bg-card transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                {category.image ? (
                  <img
                    src={category.image}
                    alt={category.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <Layers className="h-10 w-10 text-muted-foreground" />
                  </div>
                )}
              </div>

              <div className="space-y-3 p-4">
                <h3 className="truncate font-semibold">
                  {category.name}
                </h3>

                <p className="line-clamp-2 min-h-10 text-xs text-muted-foreground">
                  {category.description || "-"}
                </p>

                <div className="flex gap-2 border-t pt-3">
                  <Button
                    onClick={() => {
                      setSelectedCategory(category);
                      setDialogOpen(true);
                    }}
                    size="sm"
                    variant="outline"
                    className="flex-1"
                  >
                    <Pencil className="h-4 w-4" />
                    {tCategories("edit")}
                  </Button>

                  <Button
                    size="icon"
                    variant="outline"
                    className="text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}


      {!isLoading &&
        !isError &&
        filteredCategories.length === 0 && (
          <div className="rounded-xl border border-dashed py-16 text-center">
            <Layers className="mx-auto mb-4 h-10 w-10 text-muted-foreground" />

            <h3 className="font-semibold">
              {search
                ? tCategories("noResults")
                : tCategories("noCategories")}
            </h3>

            <p className="mt-2 text-sm text-muted-foreground">
              {search
                ? tCategories("noResultsDescription")
                : tCategories("emptyDescription")}
            </p>
          </div>
        )}



      <CategoryDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        category={selectedCategory}
        storeTypes={storeTypes}
      // onSubmit={handleCategorySubmit}
      // isPending={isPending}
      />

    </div>
  )
}
