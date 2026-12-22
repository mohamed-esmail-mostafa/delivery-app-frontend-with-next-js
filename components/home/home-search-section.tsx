"use client"

import {  Search} from "lucide-react"
import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import useImports from "@/hooks/use-imports"

export default function HomeSearchSection() {
  const { t } = useTranslation("home")
  const {tc}=useImports()

  return (
    <section>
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
          </div>

          <Button
            type="button"
            variant="default"
           
            className="h-12"
          >
            <Search className="size-4" aria-hidden="true" />
            <span>{tc("search")}</span>
          </Button>
        </div>
    </section>
  )
}
