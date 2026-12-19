"use client"

import { Clock, Search, Sparkles, X } from "lucide-react"
import { useTranslation } from "react-i18next"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

interface HomeSearchSectionProps {
  searchQuery: string
  onSearchChange: (value: string) => void
  fastDeliveryOnly: boolean
  onToggleFastDelivery: () => void
  resultsCount: number
  hasActiveFilters: boolean
  onResetFilters: () => void
}

export default function HomeSearchSection({
  searchQuery,
  onSearchChange,
  fastDeliveryOnly,
  onToggleFastDelivery,
  resultsCount,
  hasActiveFilters,
  onResetFilters,
}: HomeSearchSectionProps) {
  const { t } = useTranslation("home")

  return (
    <section
      aria-labelledby="home-hero-heading"
      className="relative overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-xs sm:p-7"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-16 -top-16 size-56 rounded-full bg-primary/10 blur-3xl"
      />

      <div className="relative space-y-5">
        <div className="max-w-2xl space-y-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            <Sparkles className="size-3.5" aria-hidden="true" />
            <span>{t("search.eyebrow")}</span>
          </span>

          <h1
            id="home-hero-heading"
            className="text-2xl font-bold tracking-tight text-balance text-foreground sm:text-3xl"
          >
            {t("search.headline")}
          </h1>

          <p className="text-sm text-pretty text-muted-foreground sm:text-base">
            {t("search.subheadline")}
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative min-w-0 flex-1">
            <Search
              className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder={t("search.placeholder")}
              aria-label={t("search.placeholder")}
              className="h-11 rounded-xl border-border bg-background ps-10 pe-10 text-sm focus-visible:border-primary focus-visible:ring-primary/25"
            />
            {searchQuery.length > 0 && (
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={() => onSearchChange("")}
                aria-label={t("search.clear")}
                className="absolute end-1.5 top-1/2 -translate-y-1/2 rounded-lg text-muted-foreground hover:text-foreground"
              >
                <X className="size-4" aria-hidden="true" />
              </Button>
            )}
          </div>

          <Button
            type="button"
            variant={fastDeliveryOnly ? "default" : "outline"}
            onClick={onToggleFastDelivery}
            aria-pressed={fastDeliveryOnly}
            className={cn(
              "h-11 shrink-0 gap-2 rounded-xl px-4 font-medium",
              !fastDeliveryOnly &&
                "border-border bg-background hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
            )}
          >
            <Clock className="size-4" aria-hidden="true" />
            <span>{t("search.fastFilter")}</span>
          </Button>
        </div>

        {hasActiveFilters && (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-muted-foreground">
            <span role="status" aria-live="polite">
              {t("search.resultsCount", { count: resultsCount })}
            </span>
            <Button
              type="button"
              variant="link"
              size="xs"
              onClick={onResetFilters}
              className="h-auto p-0 text-xs font-semibold text-primary"
            >
              {t("search.resetFilters")}
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
