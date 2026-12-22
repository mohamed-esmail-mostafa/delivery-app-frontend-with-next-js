import useImports from '@/hooks/use-imports'
import React from 'react'

export default function StoreTypesError() {
    const {isArabic}=useImports()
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
