import { Card } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import useImports from '@/hooks/use-imports'
import React from 'react'

export default function StoreTypeLoading() {
  const { isArabic, tStoreTypes } = useImports()
  return (
    <section className="container mx-auto px-3 py-6">
      <h2 className="mb-5 text-lg font-bold">{tStoreTypes("home.title")}</h2>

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
