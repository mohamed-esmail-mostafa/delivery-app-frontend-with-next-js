import useStoresPlace from '@/hooks/stores/use-stores-place'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowLeft,
  MapPin,
  Star,
  Store,
  BadgeCheck,
} from 'lucide-react'

export default function HomeStoresSection() {
    const { stores, isLoading, isError,refetch} = useStoresPlace()
  return (
     <section className="py-12 md:py-16" dir="rtl">
      <div className="container mx-auto px-4">

        {/* Section Header */}
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <span className="mb-2 block text-sm font-semibold text-primary">
              اكتشف الأفضل
            </span>

            <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              متاجر بالقرب منك
            </h2>

            <p className="mt-2 text-sm text-muted-foreground md:text-base">
              اكتشف أفضل المتاجر واطلب كل ما تحتاجه بسهولة.
            </p>
          </div>

          <Link
            href="/stores"
            className="hidden shrink-0 items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80 sm:flex"
          >
            عرض الكل
            <ArrowLeft className="size-4" />
          </Link>
        </div>

        {/* Loading Skeleton */}
        {isLoading && (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-2xl border bg-card"
              >
                <div className="aspect-[16/10] animate-pulse bg-muted" />
                <div className="space-y-3 p-4">
                  <div className="h-4 w-2/3 animate-pulse rounded bg-muted" />
                  <div className="h-3 w-1/2 animate-pulse rounded bg-muted" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!isLoading && isError && (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed py-14 text-center">
            <Store className="mb-3 size-10 text-muted-foreground" />

            <h3 className="font-semibold">
              حدث خطأ أثناء تحميل المتاجر
            </h3>

            <p className="mt-2 text-sm text-muted-foreground">
              يرجى المحاولة مرة أخرى.
            </p>

            <button
              onClick={() => refetch()}
              className="mt-4 rounded-lg bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              إعادة المحاولة
            </button>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !isError && stores.length === 0 && (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed py-14 text-center">
            <Store className="mb-3 size-10 text-muted-foreground" />

            <h3 className="font-semibold">
              لا توجد متاجر حالياً
            </h3>

            <p className="mt-2 text-sm text-muted-foreground">
              لم نعثر على متاجر في منطقتك حالياً.
            </p>
          </div>
        )}

        {/* Stores Grid */}
        {!isLoading && !isError && stores.length > 0 && (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {stores.slice(0, 8).map((store) => (
              <Link
                key={store.id}
                href={`/stores/${store.slug}`}
                className="group overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg"
              >
                {/* Store Image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                  {store.logo ? (
                    <Image
                      src={store.logo}
                      alt={store.name}
                      fill
                      unoptimized
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <Store className="size-12 text-muted-foreground/40" />
                    </div>
                  )}

                  {/* Featured Badge */}
                  {store.isFeatured && (
                    <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-background/95 px-2.5 py-1 text-xs font-semibold text-foreground shadow-sm backdrop-blur">
                      <Star className="size-3 fill-yellow-400 text-yellow-400" />
                      مميز
                    </span>
                  )}
                </div>

                {/* Store Information */}
                <div className="p-3.5 md:p-4">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <h3 className="truncate font-bold text-foreground transition-colors group-hover:text-primary">
                      {store.name}
                    </h3>

                    {store.isVerified && (
                      <BadgeCheck className="size-4 shrink-0 text-blue-500" />
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-1.5 text-xs text-muted-foreground">
                      <MapPin className="size-3.5 shrink-0" />
                      <span className="truncate">
                        {store.address || 'العنوان غير متوفر'}
                      </span>
                    </div>

                    {store.rating !== null && store.rating !== undefined && (
                      <div className="flex shrink-0 items-center gap-1 text-xs font-semibold">
                        <Star className="size-3.5 fill-yellow-400 text-yellow-400" />
                        {Number(store.rating).toFixed(1)}
                      </div>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Mobile View All */}
        {!isLoading && stores.length > 0 && (
          <div className="mt-6 flex justify-center sm:hidden">
            <Link
              href="/stores"
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-border py-3 text-sm font-semibold transition-colors hover:bg-muted"
            >
              عرض جميع المتاجر
              <ArrowLeft className="size-4" />
            </Link>
          </div>
        )}

      </div>
    </section>
  )
}
