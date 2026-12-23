import useImports from '@/hooks/use-imports'
import React from 'react'

export default function ProductsError({refetch}:any) {
  const {tProducts,tc}=useImports()
  return (
     <section className="container py-10 text-center">
        <p className="mb-3 text-sm text-muted-foreground">
          {tProducts("loadError")}
        </p>

        <button
          onClick={() => refetch()}
          className="text-sm font-medium text-primary hover:underline"
        >
          {tc("retry")}
        </button>
      </section>
  )
}
