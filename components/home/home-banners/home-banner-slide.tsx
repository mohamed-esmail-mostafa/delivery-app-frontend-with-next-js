import { Button } from '@/components/ui/button';
import { Banner } from '@/types/banner';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import React from 'react'

interface BannerSlideProps {
    banner: Banner;
    isArabic: boolean;
    cta: string;
}


export default function HomeBannerSlide({
    banner,
    isArabic,
    cta,
}: BannerSlideProps) {
    return (
        <div className='h-full relative rounded-md overflow-hidden'>
            <img src={banner.image} alt={banner.slug} loading="lazy" />
            <div className="absolute inset-0 -z-10 bg-linear-to-r from-black/80 via-black/45 to-transparent rtl:bg-linear-to-l" />

            <div className='absolute top-20 right-10'>
                <h2 className="max-w-xl text-primary text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-6xl">
                    {banner.title}
                </h2>

                <p className="max-w-lg text-sm leading-7 text-white/85 sm:text-base lg:text-lg">
                    {banner.content}
                </p>

                <Button

                    size="lg"
                    className="h-12 gap-3 rounded-xl scroll-px-7 font-semibold shadow-lg"
                >
                    <a
                        href={banner.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className='flex items-center justify-between gap-3'
                    >
                        {cta}
                        {isArabic ? (
                            <ArrowLeft className="size-4" />
                        ) : (
                            <ArrowRight className="size-4" />
                        )}
                    </a>
                </Button>
            </div>

            <div className="absolute inset-0 -z-10 bg-linear-to-r from-black/80 via-black/45 to-transparent rtl:bg-linear-to-l" />

        </div>
    )
}
