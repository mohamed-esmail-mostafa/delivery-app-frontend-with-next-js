import { Store } from '@/types/store'
import { BadgeCheck, MapPin, Star, StoreIcon } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export default function StoreCard({store}:{store:Store}) {
  return (
     <Link
                key={store.id}
                href={`/stores/${store.slug}`}
                className="group overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg"
              >
                {/* Store Image */}
                <div className="relative aspect-16/10 overflow-hidden bg-muted">
                  {store.logo ? (
                    <Image
                      src={store.logo}
                      alt={store.name}
                      fill
                      unoptimized
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <StoreIcon className="size-12 text-muted-foreground/40" />
                    </div>
                  )}

                  {/* Featured Badge */}
                  {store.isFeatured && (
                    <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-background/95 px-2.5 py-1 text-xs font-semibold text-foreground shadow-sm backdrop-blur">
                      <Star className="size-3 fill-yellow-400 text-yellow-400" />
                      مميز
                    </span>
                  )}
                </div>

                {/* Store Information */}
                <div className="p-3.5 md:p-4">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <h3 className="truncate font-bold text-foreground transition-colors group-hover:text-primary">
                      {store.name}
                    </h3>

                    {store.isVerified && (
                      <BadgeCheck className="size-4 shrink-0 text-primary" />
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    {/* <div className="flex min-w-0 items-center gap-1.5 text-xs text-muted-foreground">
                      <MapPin className="size-3.5 shrink-0" />
                      <span className="truncate">
                        {store.address || 'العنوان غير متوفر'}
                      </span>
                    </div> */}

                    {store.rating !== null && store.rating !== undefined && (
                      <div className="flex shrink-0 items-center gap-1 text-xs font-semibold">
                        <Star className="size-3.5 fill-yellow-400 text-yellow-400" />
                        {Number(store.rating).toFixed(1)}
                      </div>
                    )}
                  </div>
                </div>
              </Link>
  )
}
