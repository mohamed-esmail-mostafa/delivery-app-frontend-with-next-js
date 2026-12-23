import { Button } from '@/components/ui/button'
import useImports from '@/hooks/use-imports'
import { Store } from 'lucide-react'
import React from 'react'

export default function StoresError({ refetch }: any) {
    const { tc } = useImports()
    return (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed py-14 text-center">
            <Store className="mb-3 size-10 text-muted-foreground" />

            <h3 className="font-semibold">
                {tc("error-happened")}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
                {tc("please-try-again")}
            </p>
            <Button onClick={() => refetch()}>
               {tc("try-again")}
            </Button>
        </div>
    )
}
