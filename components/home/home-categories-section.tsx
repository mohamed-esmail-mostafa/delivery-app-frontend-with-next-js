"use client"

import { useTranslation } from "react-i18next"

import { Button } from "@/components/ui/button"
import type {
  CategoryItem,
  DeliveryCategoryId,
} from "@/hooks/use-delivery-catalog"
import { cn } from "@/lib/utils"

interface HomeCategoriesSectionProps {
  categories: CategoryItem[]
  selectedCategory: DeliveryCategoryId
  onSelectCategory: (categoryId: DeliveryCategoryId) => void
}

export default function HomeCategoriesSection({
  categories,
  selectedCategory,
  onSelectCategory,
}: HomeCategoriesSectionProps) {
  const { t } = useTranslation("home")

  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="scroll-mt-20 space-y-3"
    >
      <div className="flex items-end justify-between gap-3">
        <div>
          <h2
            id="categories-heading"
            className="text-base font-semibold tracking-tight text-foreground sm:text-lg"
          >
            {t("categories.title")}
          </h2>
          <p className="text-xs text-muted-foreground sm:text-sm">
            {t("categories.subtitle")}
          </p>
        </div>

        {selectedCategory !== "all" && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => onSelectCategory("all")}
            className="text-xs font-semibold text-primary hover:bg-primary/10 hover:text-primary"
          >
            {t("categories.viewAll")}
          </Button>
        )}
      </div>

      <div className="flex [scrollbar-width:none] gap-2.5 overflow-x-auto pb-1 sm:grid sm:grid-cols-4 sm:overflow-visible lg:grid-cols-7 [&::-webkit-scrollbar]:hidden">
        {categories.map((category) => {
          const Icon = category.icon
          const isSelected = selectedCategory === category.id

          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelectCategory(category.id)}
              className={cn(
                "group flex min-h-11 min-w-[6.75rem] shrink-0 flex-col items-center justify-center gap-2 rounded-2xl border px-3 py-3 text-center transition-all outline-none focus-visible:ring-2 focus-visible:ring-primary/50 sm:min-w-0",
                isSelected
                  ? "border-primary bg-primary text-primary-foreground shadow-sm"
                  : "border-border bg-card text-foreground hover:border-primary/40 hover:bg-primary/5"
              )}
            >
              <span
                className={cn(
                  "flex size-10 items-center justify-center rounded-xl transition-colors",
                  isSelected
                    ? "bg-primary-foreground/15 text-primary-foreground"
                    : "bg-primary/10 text-primary group-hover:bg-primary/15"
                )}
              >
                <Icon className="size-5" aria-hidden="true" />
              </span>

              <span className="flex flex-col items-center gap-0.5 leading-tight">
                <span className="truncate text-xs font-semibold">
                  {category.label}
                </span>
                <span
                  className={cn(
                    "text-[10px]",
                    isSelected
                      ? "text-primary-foreground/80"
                      : "text-muted-foreground"
                  )}
                >
                  {category.count}
                </span>
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
