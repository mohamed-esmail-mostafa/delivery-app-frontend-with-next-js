import useImports from '@/hooks/use-imports'
import { StoreType } from '@/types/store-type'
import React from 'react'

export default function HomeStoreTypeCard({item}:{item:StoreType}) {
    const {isArabic}=useImports()
  return (
    <div>
        <div className='rounded-md overflow-hidden h-32'>
            <img src={item.image || ''} className='h-full w-full' alt={item.name_ar} />
        </div>
        <div>
            <h4 className='text-center'>{isArabic ? item.name_ar : item.name_en}</h4>
        </div>
    </div>
  )
}
