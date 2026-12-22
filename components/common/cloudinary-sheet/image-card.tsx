import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import useMedia from '@/hooks/media/use-media'
import useImports from '@/hooks/use-imports'
import { Calendar, HardDrive, ImageIcon, Maximize2 } from 'lucide-react'
import React, { useState } from 'react'


export default function ImageCard({ img }: any) {
    const { tMedia, isArabic } = useImports()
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
        <Card
            key={img.publicId}
            className="group overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
        >
            <div
                className="relative aspect-square cursor-pointer overflow-hidden bg-muted"
            // onClick={() => setPreview(img.url)}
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
                <Button>{tMedia("choose-this-image")}</Button>
            </div>
        </Card>
    )
}
