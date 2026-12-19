
'use client'

import usePlaceStoreTypes from '@/hooks/store-types/use-place-store-types'
import useImports from '@/hooks/use-imports'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { Store, MapPin } from 'lucide-react'

export default function HomeStoreTypes() {
  const {
    data,
    isLoading,
    isFetching,
    isError,
  } = usePlaceStoreTypes()

  const { isArabic } = useImports()

  const title = isArabic ? 'تسوق حسب القسم' : 'Shop by category'

  if (isLoading) {
    return (
      <section className="container mx-auto px-3 py-6">
        <h2 className="mb-5 text-lg font-bold">{title}</h2>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {Array.from({ length: 8 }).map((_, index) => (
            <Card key={index} className="overflow-hidden rounded-2xl p-0">
              <Skeleton className="aspect-square w-full rounded-none" />
              <div className="p-3">
                <Skeleton className="mx-auto h-4 w-3/4" />
              </div>
            </Card>
          ))}
        </div>
      </section>
    )
  }

  if (isError) {
    return (
      <section className="container mx-auto px-3 py-8 text-center">
        <p className="text-sm text-destructive">
          {isArabic
            ? 'حدث خطأ أثناء تحميل الأقسام'
            : 'Something went wrong while loading categories'}
        </p>
      </section>
    )
  }

  if (!data.length) {
    return (
      <section className="container mx-auto px-3 py-10">
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed py-10 text-center">
          <div className="mb-3 flex size-14 items-center justify-center rounded-full bg-muted">
            <Store className="size-7 text-muted-foreground" />
          </div>

          <h3 className="font-semibold">
            {isArabic ? 'لا توجد أقسام متاحة' : 'No categories available'}
          </h3>

          <p className="mt-1 text-sm text-muted-foreground">
            {isArabic
              ? 'لا توجد أقسام متاحة في منطقتك حالياً'
              : 'There are no categories available in your area right now'}
          </p>
        </div>
      </section>
    )
  }

  return (
    <section className="container mx-auto px-3 py-6">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight">
            {title}
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            {isArabic
              ? 'اكتشف المتاجر والخدمات المتاحة بالقرب منك'
              : 'Discover stores and services available near you'}
          </p>
        </div>

        {isFetching && (
          <span className="size-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        )}
      </div>

      <div className="grid grid-cols-3 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {data.map((item) => (
          <Card
            key={item.id}
            className="group overflow-hidden border-none transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
          >
            <CardContent className="p-0">
              <div className="relative aspect-square overflow-hidden bg-muted rounded-full">
                <img
                  src={item.image || '/test.jpeg'}
                  alt={isArabic ? item.name_ar : item.name_en}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="p-3 text-center">
                <h3 className="truncate text-sm font-semibold">
                  {isArabic ? item.name_ar : item.name_en}
                </h3>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
