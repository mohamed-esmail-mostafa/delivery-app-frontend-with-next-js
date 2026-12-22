import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import useMedia from '@/hooks/media/use-media'
import useImports from '@/hooks/use-imports'
import { Calendar, HardDrive, ImageIcon, Images, Maximize2 } from 'lucide-react'
import React, { useState } from 'react'

export default function CloudinarySheet() {
    const [cursor, setCursor] = useState<string | null>(null)
    const [cursorHistory, setCursorHistory] = useState<(string | null)[]>([])
    const [preview, setPreview] = useState<string | null>(null)
    const { data, isError, isLoading, isFetching, refetch } = useMedia(cursor)
    const { tMedia, isArabic } = useImports()


    const images = data?.images ?? []
    const nextCursor = data?.nextCursor ?? null

    const handleNext = () => {
        if (!nextCursor || isFetching) return

        setCursorHistory(prev => [...prev, cursor])
        setCursor(nextCursor)
    }

    const handlePrevious = () => {
        if (cursorHistory.length === 0 || isFetching) return

        const previous = cursorHistory[cursorHistory.length - 1]

        setCursorHistory(prev => prev.slice(0, -1))
        setCursor(previous)
    }



    const formatBytes = (bytes: number) => {
        if (bytes < 1024) return `${bytes} B`
        if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
        return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
    }

    const formatDate = (date: string) => {
        return new Date(date).toLocaleDateString(
            isArabic ? 'ar-EG' : 'en-US',
            {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
            }
        )
    }
    return (
        <div>
            <Sheet>
                <SheetTrigger>
                    <Button> <Images /> {tMedia("open-gallery")}</Button>
                </SheetTrigger>
                <SheetContent side='bottom' className="px-3 max-h-9/12">
                     <div className="grid grid-cols-3 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                        {images.map((img: any) => (
                            <Card
                                key={img.publicId}
                                className="group overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
                            >
                                <div
                                    className="relative aspect-square cursor-pointer overflow-hidden bg-muted"
                                    onClick={() => setPreview(img.url)}
                                >
                                    <img
                                        src={img.url}
                                        alt={img.publicId}
                                        loading="lazy"
                                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                    />

                                    <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/30">
                                        <Maximize2 className="h-6 w-6 text-white opacity-0 transition-opacity group-hover:opacity-100" />
                                    </div>

                                    <span className="absolute start-2 top-2 rounded-md bg-black/60 px-2 py-1 text-xs font-medium uppercase text-white">
                                        {img.format}
                                    </span>
                                </div>

                                <div className="space-y-3 p-3">
                                    <p
                                        className="truncate text-xs font-medium"
                                        title={img.publicId}
                                    >
                                        {img.publicId.split('/').pop()}
                                    </p>

                                    <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                                        <span className="flex items-center gap-1">
                                            <ImageIcon className="h-3.5 w-3.5" />
                                            {img.width} × {img.height}
                                        </span>

                                        <span className="flex items-center gap-1">
                                            <HardDrive className="h-3.5 w-3.5" />
                                            {formatBytes(img.bytes)}
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                        <Calendar className="h-3.5 w-3.5" />
                                        {formatDate(img.createdAt)}
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </SheetContent>
            </Sheet>
            {/* <Dialog>
                <DialogTrigger>open</DialogTrigger>
                <DialogContent>
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                        {images.map((img: any) => (
                            <Card
                                key={img.publicId}
                                className="group overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
                            >
                                <div
                                    className="relative aspect-square cursor-pointer overflow-hidden bg-muted"
                                    onClick={() => setPreview(img.url)}
                                >
                                    <img
                                        src={img.url}
                                        alt={img.publicId}
                                        loading="lazy"
                                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                    />

                                    <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/30">
                                        <Maximize2 className="h-6 w-6 text-white opacity-0 transition-opacity group-hover:opacity-100" />
                                    </div>

                                    <span className="absolute start-2 top-2 rounded-md bg-black/60 px-2 py-1 text-xs font-medium uppercase text-white">
                                        {img.format}
                                    </span>
                                </div>

                                <div className="space-y-3 p-3">
                                    <p
                                        className="truncate text-xs font-medium"
                                        title={img.publicId}
                                    >
                                        {img.publicId.split('/').pop()}
                                    </p>

                                    <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                                        <span className="flex items-center gap-1">
                                            <ImageIcon className="h-3.5 w-3.5" />
                                            {img.width} × {img.height}
                                        </span>

                                        <span className="flex items-center gap-1">
                                            <HardDrive className="h-3.5 w-3.5" />
                                            {formatBytes(img.bytes)}
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                        <Calendar className="h-3.5 w-3.5" />
                                        {formatDate(img.createdAt)}
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </DialogContent>
            </Dialog> */}
        </div>
    )
}
