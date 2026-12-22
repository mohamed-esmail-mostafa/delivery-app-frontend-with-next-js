
'use client'
import usePlaceStoreTypes from '@/hooks/store-types/use-place-store-types'
import useImports from '@/hooks/use-imports'
import HomeStoreTypeCard from './home-store-type-card'
import SectionTitle from '@/components/ui/section-title'
import StoreTypesError from './store-types-error'
import StoreTypeLoading from './store-type-loading'
import HomeNoStoreTypeFound from './home-no-store-type-found'

export default function HomeStoreTypes() {
  const {
    data,
    isLoading,
    isFetching,
    isError,
  } = usePlaceStoreTypes()

  const { tStoreTypes } = useImports()

  
  if (isLoading) {
    return (
     <StoreTypeLoading />
    )
  }

  if (isError) {
    return (
     <StoreTypesError />
    )
  }

  if (!data.length) {
    return (
     <HomeNoStoreTypeFound />
    )
  }

  return (
    <section className="container mx-auto px-3 py-6">
      <SectionTitle title={tStoreTypes("home.title")} subtitle={tStoreTypes("home.subtitle")} />
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {data.map((item) => (
          <HomeStoreTypeCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}
