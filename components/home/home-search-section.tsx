"use client"

import { Clock, Search} from "lucide-react"
import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import useImports from "@/hooks/use-imports"

interface HomeSearchSectionProps {
  searchQuery: string
  onSearchChange: (value: string) => void
  fastDeliveryOnly: boolean
  onToggleFastDelivery: () => void
  resultsCount: number
  hasActiveFilters: boolean
  onResetFilters: () => void
}

export default function HomeSearchSection() {
  const { t } = useTranslation("home")
  const {tc}=useImports()

  return (
    <section
      aria-labelledby="home-hero-heading"
      className="relative overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-xs sm:p-7"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-e-16 -top-16 size-56 rounded-full bg-primary/10 blur-3xl"
      />

      <div className="relative space-y-5">
        <div className="max-w-2xl space-y-2">
          <p className="text-sm text-pretty text-muted-foreground sm:text-base">
            {t("search.subheadline")}
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative min-w-0 flex-1">
            <Search
              className="pointer-events-none absolute inset-s-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              type="search"
            
              placeholder={t("search.placeholder")}
              aria-label={t("search.placeholder")}
              className="h-11 rounded-xl border-border bg-background ps-10 pe-10 text-sm focus-visible:border-primary focus-visible:ring-primary/25"
            />
            {/* {searchQuery.length > 0 && (
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={() => onSearchChange("")}
                aria-label={t("search.clear")}
                className="absolute inset-e-1.5 top-1/2 -translate-y-1/2 rounded-lg text-muted-foreground hover:text-foreground"
              >
                <X className="size-4" aria-hidden="true" />
              </Button>
            )} */}
          </div>

          <Button
            type="button"
            variant="default"
           
            className="h-12"
          >
            <Clock className="size-4" aria-hidden="true" />
            <span>{tc("search")}</span>
            {/* <span>{t("search.fastFilter")}</span> */}
          </Button>
        </div>

       
      </div>
    </section>
  )
}
