'use client'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import Loading from '@/components/ui/loading'
import useMedia from '@/hooks/media/use-media'
import useImports from '@/hooks/use-imports'
import { Calendar, ChevronLeft, ChevronRight, HardDrive, ImageIcon, Maximize2, RefreshCw } from 'lucide-react'
import React, { useState } from 'react'

export default function MediaPage() {
     const [cursor, setCursor] = useState<string | null>(null)
    const [cursorHistory, setCursorHistory] = useState<(string | null)[]>([])
    const [preview, setPreview] = useState<string | null>(null)
    const {data,isError, isLoading,isFetching,refetch}=useMedia(cursor)
    const {tMedia,isArabic}=useImports()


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

    if (isLoading) return <Loading message={tMedia('loading')} />




    if (isError) {
        return (
            <div className="flex min-h-100 flex-col items-center justify-center gap-4">
                <div className="rounded-full bg-destructive/10 p-4">
                    <ImageIcon className="h-8 w-8 text-destructive" />
                </div>

                <div className="text-center">
                    <h3 className="text-lg font-semibold">
                        {tMedia('failed_title')}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                        {tMedia('failed_description')}
                    </p>
                </div>

                <Button onClick={() => refetch()} variant="outline">
                    <RefreshCw className="h-4 w-4 me-2" />
                    {tMedia('try_again')}
                </Button>
            </div>
        )
    }




  return (
    <div className="space-y-6" dir={isArabic ? 'rtl' : 'ltr'}>

            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">
                        {tMedia('title')}
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        {tMedia('description')}
                    </p>
                </div>

                <div className="flex items-center gap-2 rounded-lg border bg-card px-4 py-2">
                    <ImageIcon className="h-5 w-5 text-primary" />
                    <span className="text-sm font-medium">
                        {tMedia('images_count', { count: images.length })}
                    </span>
                </div>
            </div>

            {/* Gallery */}
            {images.length === 0 ? (
                <Card className="flex min-h-[350px] flex-col items-center justify-center border-dashed p-8">
                    <div className="rounded-full bg-muted p-5">
                        <ImageIcon className="h-10 w-10 text-muted-foreground" />
                    </div>

                    <h3 className="mt-4 text-lg font-semibold">
                        {tMedia('no_media_title')}
                    </h3>

                    <p className="mt-2 text-sm text-muted-foreground">
                        {tMedia('no_media_description')}
                    </p>
                </Card>
            ) : (
                <div className="relative">
                    {isFetching && (
                        <div className="absolute inset-0 z-10 flex items-center justify-center rounded-xl bg-background/50 backdrop-blur-[2px]">
                            <RefreshCw className="h-7 w-7 animate-spin text-primary" />
                        </div>
                    )}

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
                </div>
            )}

            {/* Pagination */}
            <div className="flex flex-col gap-3 border-t pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-muted-foreground">
                    {tMedia('showing_images', { count: images.length })}
                </p>

                <div className="flex items-center gap-2">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={handlePrevious}
                        disabled={cursorHistory.length === 0 || isFetching}
                    >
                        {isArabic ? (
                            <ChevronRight className="h-4 w-4 me-1" />
                        ) : (
                            <ChevronLeft className="h-4 w-4 me-1" />
                        )}
                        {tMedia('previous')}
                    </Button>

                    <Button
                        variant="outline"
                        size="sm"
                        onClick={handleNext}
                        disabled={!nextCursor || isFetching}
                    >
                        {tMedia('next')}
                        {isArabic ? (
                            <ChevronLeft className="h-4 w-4 ms-1" />
                        ) : (
                            <ChevronRight className="h-4 w-4 ms-1" />
                        )}
                    </Button>
                </div>
            </div>

            {/* Preview */}
            {preview && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
                    onClick={() => setPreview(null)}
                >
                    <button
                        type="button"
                        className="absolute end-5 top-5 text-3xl text-white"
                        onClick={() => setPreview(null)}
                        aria-label={tMedia('close_preview')}
                    >
                        &times;
                    </button>

                    <img
                        src={preview}
                        alt={tMedia('image_preview')}
                        className="max-h-[85vh] max-w-full rounded-lg object-contain"
                        onClick={e => e.stopPropagation()}
                    />
                </div>
            )}
        </div>
  )
}
