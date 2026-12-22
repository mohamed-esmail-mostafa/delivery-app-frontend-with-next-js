import useImports from '@/hooks/use-imports'
import { Store } from 'lucide-react'
import React from 'react'

export default function HomeNoStoreTypeFound() {
    const { isArabic } = useImports()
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
