
'use client'

import { useEffect, useCallback, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import {
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  RotateCw,
  Layers3,
} from 'lucide-react'

import { useTranslation } from 'react-i18next'
import useCategories from '@/hooks/categories/use-categories'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'
import { Category } from '@/types/category'

export default function HomeCategoriesSection() {
  const { t, i18n } = useTranslation('home')
  const { data = [], isError, isFetching, isLoading, refetch } =
    useCategories()

  const isArabic = i18n.language.startsWith('ar')

  const [emblaRef, emblaApi] = useEmblaCarousel({
    direction: isArabic ? 'rtl' : 'ltr',
    align: 'start',
    containScroll: 'trimSnaps',
    dragFree: true,
    loop: false,
  })

  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)

  const updateScrollButtons = useCallback(() => {
    if (!emblaApi) return

    setCanScrollPrev(emblaApi.canScrollPrev())
    setCanScrollNext(emblaApi.canScrollNext())
  }, [emblaApi])

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext()
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return

    updateScrollButtons()

    emblaApi.on('select', updateScrollButtons)
    emblaApi.on('reInit', updateScrollButtons)

    return () => {
      emblaApi.off('select', updateScrollButtons)
      emblaApi.off('reInit', updateScrollButtons)
    }
  }, [emblaApi, updateScrollButtons, data])

  if (isLoading) {
    return (
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <Skeleton className="h-6 w-32" />
            <Skeleton className="h-4 w-48" />
          </div>
        </div>

        <div className="flex gap-3 overflow-hidden">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="min-w-0 flex-[0_0_28%] space-y-2 sm:flex-[0_0_18%] md:flex-[0_0_13%]"
            >
              <Skeleton className="aspect-square w-full rounded-2xl" />
              <Skeleton className="mx-auto h-4 w-3/4" />
            </div>
          ))}
        </div>
      </section>
    )
  }

  if (isError) {
    return (
      <section className="rounded-2xl border border-dashed p-8 text-center">
        <AlertCircle className="mx-auto mb-3 size-8 text-destructive" />

        <h3 className="font-semibold">
          {t('categories.error_title')}
        </h3>

        <p className="mt-1 text-sm text-muted-foreground">
          {t('categories.error_description')}
        </p>

        <Button
          variant="outline"
          size="sm"
          className="mt-4 gap-2"
          onClick={() => refetch()}
        >
          <RotateCw className="size-4" />
          {t('categories.retry')}
        </Button>
      </section>
    )
  }

  if (!data.length) {
    return (
      <section className="rounded-2xl border border-dashed p-8 text-center">
        <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-muted">
          <Layers3 className="size-6 text-muted-foreground" />
        </div>

        <h3 className="font-semibold">
          {t('categories.empty_title')}
        </h3>

        <p className="mt-1 text-sm text-muted-foreground">
          {t('categories.empty_description')}
        </p>
      </section>
    )
  }

  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      dir={isArabic ? 'rtl' : 'ltr'}
      className="scroll-mt-20 space-y-4"
    >
      {/* Section Header */}
      <div className="flex items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h2
              id="categories-heading"
              className="text-lg font-bold tracking-tight text-foreground sm:text-xl"
            >
              {t('categories.title')}
            </h2>

            {isFetching && (
              <span className="size-3 animate-spin rounded-full border-2 border-primary border-t-transparent" />
            )}
          </div>

          <p className="text-xs text-muted-foreground sm:text-sm">
            {t('categories.subtitle')}
          </p>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1.5 sm:flex">
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-9 rounded-full"
            disabled={!canScrollPrev}
            onClick={scrollPrev}
            aria-label={t('categories.previous')}
          >
            {isArabic ? (
              <ChevronRight className="size-4" />
            ) : (
              <ChevronLeft className="size-4" />
            )}
          </Button>

          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-9 rounded-full"
            disabled={!canScrollNext}
            onClick={scrollNext}
            aria-label={t('categories.next')}
          >
            {isArabic ? (
              <ChevronLeft className="size-4" />
            ) : (
              <ChevronRight className="size-4" />
            )}
          </Button>
        </div>
      </div>

      {/* Carousel */}
      <div className="relative">
        <div
          className="overflow-hidden"
          ref={emblaRef}
        >
          <div className="-ms-3 flex touch-pan-y">
            {data.map((category:Category) => (
              <div
                key={category.id}
                className="min-w-0 flex-[0_0_30%] ps-3 sm:flex-[0_0_20%] md:flex-[0_0_15%] lg:flex-[0_0_12.5%]"
              >
                <article className="group flex h-full flex-col items-center text-center">
                  {/* Image */}
                  <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-muted ring-1 ring-border/60 transition-all duration-300 group-hover:-translate-y-1 group-hover:ring-primary/40 group-hover:shadow-md">
                    <img
                      src={category.image || '/test.jpeg'}
                      alt={category.name}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  </div>

                  {/* Category Name */}
                  <h3 className="mt-2.5 line-clamp-2 w-full px-0.5 text-xs font-semibold leading-5 text-foreground transition-colors group-hover:text-primary sm:text-sm">
                    {category.name}
                  </h3>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
