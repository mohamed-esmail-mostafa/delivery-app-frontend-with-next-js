
'use client'

import { useState } from 'react'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { MapPin, Check, ChevronDown, MapPinned } from 'lucide-react'
// import usePlaces from '@/hooks/places/use-places'
import useImports from '@/hooks/use-imports'
import type { Place } from '@/types/places'
import { usePlaces } from '@/context/places-provider'

export default function HomeSelectPlace() {
  const [open, setOpen] = useState(false)

  const { isLoading, data = [], selectedPlace, setSelectPlace } = usePlaces()
  const { isArabic } = useImports()

  const handleSelectPlace = (place: Place) => {
    setSelectPlace(place)
    setOpen(false)
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger >
        <Button
          variant="outline"
          className="h-11 gap-2 rounded-xl px-3"
        >
          <MapPin className="size-4 text-primary" />

          <span className="max-w-32 truncate font-medium">
            {selectedPlace?.name ??
              (isArabic ? 'اختر منطقتك' : 'Select your area')}
          </span>

          <ChevronDown className="size-4 text-muted-foreground" />
        </Button>
      </SheetTrigger>

      <SheetContent
        side="bottom"
        className="max-h-[80dvh] rounded-t-3xl px-4 pb-8"
      >
        <SheetHeader className="mb-5">
          <div className="mx-auto mb-2 flex size-12 items-center justify-center rounded-2xl bg-primary/10">
            <MapPinned className="size-6 text-primary" />
          </div>

          <SheetTitle className="text-center text-lg">
            {isArabic ? 'اختر منطقتك' : 'Choose your area'}
          </SheetTitle>

          <p className="text-center text-sm text-muted-foreground">
            {isArabic
              ? 'اختر منطقتك لعرض المتاجر والخدمات المتاحة بالقرب منك'
              : 'Select your area to discover available stores and services'}
          </p>
        </SheetHeader>

        <div className="max-h-[50dvh] space-y-2 overflow-y-auto">
          {isLoading ? (
            Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="h-14 animate-pulse rounded-xl bg-muted"
              />
            ))
          ) : data.length === 0 ? (
            <div className="py-10 text-center">
              <MapPin className="mx-auto mb-3 size-8 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">
                {isArabic
                  ? 'لا توجد مناطق متاحة حالياً'
                  : 'No areas available right now'}
              </p>
            </div>
          ) : (
            data.map((place: Place) => {
              const isSelected = selectedPlace?.id === place.id

              return (
                <Button
                  key={place.id}
                  type="button"
                  variant="outline"
                  onClick={() => handleSelectPlace(place)}
                  className={`flex h-14 w-full items-center justify-between rounded-xl px-4 ${
                    isSelected
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:bg-muted'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <MapPin
                      className={`size-4 ${
                        isSelected ? 'text-primary' : 'text-muted-foreground'
                      }`}
                    />
                    <span>{place.name}</span>
                  </span>

                  {isSelected && (
                    <Check className="size-5 text-primary" />
                  )}
                </Button>
              )
            })
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}
