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
import StoresLoading from './stores-loading'
import StoresError from './stores-error'
import SectionTitle from '@/components/ui/section-title'
import useImports from '@/hooks/use-imports'
import StoreCard from './store-card'

export default function HomeStoresSection() {
  const { tc, tStores } = useImports()
  const { stores, isLoading, isError, refetch } = useStoresPlace()
  return (
    <section className="py-12 md:py-16" dir="rtl">
      <div className="container mx-auto px-1">

        <SectionTitle title={tStores("near-stores")} >

          <Link
            href="/stores"
            className="hidden shrink-0 items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80 sm:flex"
          >
            {tStores("show-stores")}
            <ArrowLeft className="size-4" />
          </Link>
        </SectionTitle>



        {/* Loading Skeleton */}
        {isLoading && (
          <StoresLoading />
        )}

        {/* Error State */}
        {!isLoading && isError && (
          <StoresError refetch={refetch} />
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
          <div className="grid grid-cols-2 gap-1 md:grid-cols-3 lg:grid-cols-4">
            {stores.slice(0, 8).map((store) => (
              <StoreCard key={store.id} store={store} />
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
              {tStores("show-stores")}
              <ArrowLeft className="size-4" />
            </Link>
          </div>
        )}

      </div>
    </section>
  )
}
