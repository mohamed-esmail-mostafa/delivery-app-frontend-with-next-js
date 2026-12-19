"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import { useTranslation } from "react-i18next"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type {
  BannerItem,
  DeliveryCategoryId,
} from "@/hooks/use-delivery-catalog"
import { cn } from "@/lib/utils"

interface HomeBannersSectionProps {
  banners: BannerItem[]
  onSelectCategory: (categoryId: DeliveryCategoryId) => void
}

export default function HomeBannersSection({
  banners,
  onSelectCategory,
}: HomeBannersSectionProps) {
  const { t } = useTranslation("home")
  const trackRef = useRef<HTMLDivElement>(null)
  const slideRefs = useRef<Array<HTMLElement | null>>([])
  const [activeIndex, setActiveIndex] = useState(0)
  const [announcement, setAnnouncement] = useState("")

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const index = Number(
              (entry.target as HTMLElement).dataset.slideIndex
            )
            if (!Number.isNaN(index)) {
              setActiveIndex(index)
            }
          }
        }
      },
      { root: track, threshold: 0.65 }
    )

    for (const slide of slideRefs.current) {
      if (slide) observer.observe(slide)
    }

    return () => observer.disconnect()
  }, [banners.length])

  const scrollToSlide = useCallback(
    (index: number) => {
      const track = trackRef.current
      const wrappedIndex = (index + banners.length) % banners.length
      const slide = slideRefs.current[wrappedIndex]
      if (!track || !slide) return

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches

      track.scrollTo({
        left: slide.offsetLeft - track.offsetLeft,
        behavior: reducedMotion ? "auto" : "smooth",
      })

      setActiveIndex(wrappedIndex)
      setAnnouncement(
        t("banners.slideLabel", {
          current: wrappedIndex + 1,
          total: banners.length,
        })
      )
    },
    [banners.length, t]
  )

  return (
    <section
      aria-roledescription="carousel"
      aria-label={t("banners.regionLabel")}
      className="space-y-3"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
          {t("banners.regionLabel")}
        </h2>

        <div className="flex items-center gap-1.5 lg:hidden">
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            onClick={() => scrollToSlide(activeIndex - 1)}
            aria-label={t("banners.previous")}
            className="size-8 touch-manipulation rounded-full hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
          >
            <ChevronLeft className="size-4 rtl:rotate-180" aria-hidden="true" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            onClick={() => scrollToSlide(activeIndex + 1)}
            aria-label={t("banners.next")}
            className="size-8 touch-manipulation rounded-full hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
          >
            <ChevronRight
              className="size-4 rtl:rotate-180"
              aria-hidden="true"
            />
          </Button>
        </div>
      </div>

      <div
        ref={trackRef}
        tabIndex={0}
        role="group"
        aria-label={t("banners.regionLabel")}
        className="flex touch-manipulation snap-x snap-mandatory [scrollbar-width:none] gap-4 overflow-x-auto overscroll-x-contain pb-1 [&::-webkit-scrollbar]:hidden"
      >
        {banners.map((banner, index) => {
          const Icon = banner.icon
          const isEmphasized = Boolean(banner.emphasized)

          return (
            <article
              key={banner.id}
              ref={(el) => {
                slideRefs.current[index] = el
              }}
              data-slide-index={index}
              role="group"
              aria-roledescription="slide"
              aria-label={t("banners.slideLabel", {
                current: index + 1,
                total: banners.length,
              })}
              className={cn(
                "relative flex shrink-0 basis-[88%] snap-start flex-col justify-between gap-4 overflow-hidden rounded-2xl border p-5 transition-colors sm:basis-[62%] lg:basis-[calc(33.333%-0.67rem)]",
                isEmphasized
                  ? "border-primary bg-primary text-primary-foreground shadow-sm"
                  : "border-primary/20 bg-card text-foreground"
              )}
            >
              <div
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute -end-6 -bottom-6 flex size-28 items-center justify-center rounded-full",
                  isEmphasized
                    ? "bg-primary-foreground/10 text-primary-foreground/20"
                    : "bg-primary/8 text-primary/15"
                )}
              >
                <Icon className="size-14" />
              </div>

              <div className="relative space-y-2.5">
                <Badge
                  variant={isEmphasized ? "secondary" : "default"}
                  className={cn(
                    "w-fit rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                    isEmphasized &&
                      "bg-primary-foreground/15 text-primary-foreground"
                  )}
                >
                  {banner.badge}
                </Badge>

                <h3 className="text-base leading-snug font-semibold text-balance sm:text-lg">
                  {banner.title}
                </h3>

                <p
                  className={cn(
                    "text-xs leading-relaxed text-pretty sm:text-sm",
                    isEmphasized
                      ? "text-primary-foreground/85"
                      : "text-muted-foreground"
                  )}
                >
                  {banner.description}
                </p>
              </div>

              <div className="relative pt-1">
                <Button
                  type="button"
                  size="sm"
                  variant={isEmphasized ? "secondary" : "outline"}
                  onClick={() => onSelectCategory(banner.targetCategory)}
                  className={cn(
                    "h-9 gap-1.5 rounded-xl font-medium",
                    isEmphasized
                      ? "bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                      : "border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground"
                  )}
                >
                  <span>{banner.cta}</span>
                  <ArrowRight
                    className="size-3.5 rtl:rotate-180"
                    aria-hidden="true"
                  />
                </Button>
              </div>
            </article>
          )
        })}
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {announcement}
      </p>

      <nav
        aria-label={t("banners.chooseSlide")}
        className="flex items-center justify-center gap-1.5 lg:hidden"
      >
        {banners.map((banner, index) => {
          const isCurrent = activeIndex === index
          return (
            <button
              key={banner.id}
              type="button"
              onClick={() => scrollToSlide(index)}
              aria-current={isCurrent ? "true" : undefined}
              aria-label={t("banners.slideLabel", {
                current: index + 1,
                total: banners.length,
              })}
              className="relative flex min-h-6 min-w-6 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
            >
              <span
                className={cn(
                  "block h-2 rounded-full transition-all",
                  isCurrent ? "w-6 bg-primary" : "w-2 bg-primary/25"
                )}
              />
            </button>
          )
        })}
      </nav>
    </section>
  )
}
