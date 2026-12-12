import React from 'react'
import { Sheet, SheetContent, SheetHeader, SheetTrigger } from '../ui/sheet'
import usePlaces from '@/hooks/places/use-places'
import { Button } from '../ui/button'
import { Place } from '@/types/places'
import { Map, MapIcon, MapPin } from 'lucide-react'

export default function HomeSelectPlace() {
    const { isLoading, data, selectedPlace, setSelectPlace } = usePlaces()
    return (
        <Sheet>
            <SheetTrigger>
                <MapPin />
            </SheetTrigger>

            <SheetContent side='bottom' className="gap-0 px-3 py-5">
                <SheetHeader>
                    <h3 className='text-center'>SElect Your Place</h3>
                </SheetHeader>
                <div className='flex flex-col mt-5'>
                    {data?.map((place: Place) => (
                        <Button className="h-12 mb-1" onClick={() => {
                            setSelectPlace(place)
                        }}>
                            {place.name}
                        </Button>
                    ))}
                </div>
            </SheetContent>
        </Sheet>
    )
}
