import useStoreTypes from '@/hooks/store-types/use-place-store-types'
import useImports from '@/hooks/use-imports'
import { Card, CardContent } from '@/components/ui/card'

export default function HomeStoreTypes() {
    const { isLoading, data, refetch } = useStoreTypes()
    const { isArabic } = useImports()
    console.log("data", data)
    return (
        <div className='container mx-auto px-3'>
            {isLoading ? (<>loainf</>) : (
                <div>
                    {data.length === 0 ? null : (
                        <div className='grid grid-cols-4 gap-3'>
                            {data.map((item: any) => (
                                <Card className='p-0'>
                                    <CardContent className='flex flex-col items-center justify-center p-0'>

                                        <div className='rounded-md overflow-hidden'>
                                            <img src={item.image ? item.image : '/test.jpeg'} alt="" />
                                        </div>
                                        <h2 className='mt-1 p-2'>{isArabic ? item.name_ar : item.name_en}</h2>
                                    </CardContent>

                                </Card>
                            ))}
                        </div>
                    )}
                </div>)}
        </div>
    )
}
