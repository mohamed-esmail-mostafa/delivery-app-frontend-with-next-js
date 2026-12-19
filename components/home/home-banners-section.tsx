"use client";
import Autoplay from "embla-carousel-autoplay"

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  ChevronLeft,
  ChevronRight,
  LoaderCircle,
  RefreshCw,
} from "lucide-react";
import { useTranslation } from "react-i18next";

import useBanners from "@/hooks/banners/use-banners";
import { Button } from "@/components/ui/button";
import { Banner } from "@/types/banner";
import { Skeleton } from "../ui/skeleton";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { useMemo } from "react";
import useImports from "@/hooks/use-imports";




interface BannerSlideProps {
  banner: Banner;
  isArabic: boolean;
  cta: string;
}


function BannerSlide({
  banner,
  isArabic,
  cta,
}: BannerSlideProps) {
  return (
    <div className="relative isolate flex min-h-[320px] w-full items-center overflow-hidden rounded-3xl bg-muted sm:min-h-[400px] lg:min-h-[480px]">

      {/* Background image */}
      <img
        src={banner.image}
        alt={banner.title}
        className="absolute inset-0 -z-20 size-full object-cover"
        loading="lazy"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/45 to-transparent rtl:bg-gradient-to-l" />

      {/* Content */}
      <div
        className={`relative z-10 w-full max-w-2xl space-y-5 px-8 py-12 text-white sm:px-14 lg:px-20 ${
          isArabic ? "text-right" : "text-left"
        }`}
      >
        <div className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-medium text-white backdrop-blur-md">
          {banner.slug.replaceAll("-", " ")}
        </div>

        <h2 className="max-w-xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-6xl">
          {banner.title}
        </h2>

        <p className="max-w-lg text-sm leading-7 text-white/85 sm:text-base lg:text-lg">
          {banner.content}
        </p>

        <Button
          
          size="lg"
          className="h-12 gap-3 rounded-xl px-7 font-semibold shadow-lg"
        >
          <a
            href={banner.link}
            target="_blank"
            rel="noopener noreferrer"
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

      {/* Bottom decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
    </div>
  );
}


export default function HomeBannersSection() {
  const { t, i18n } = useTranslation("home");
  const {isArabic}=useImports()

  const {
    data,
    isError,
    isLoading,
    isFetching,
    refetch,
  } = useBanners();




 const autoplay = useMemo(
    () =>
      Autoplay({
        delay: 4500,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    []
  );


  // Loading state
  if (isLoading) {
    return (
       <section className="container mx-auto px-4">
        <Skeleton className="h-[320px] w-full rounded-3xl sm:h-[400px] lg:h-[480px]" />
      </section>
    );
  }

  // Error state
  if (isError) {
    return (
      <section className="container mx-auto px-4">
        <div className="flex min-h-[260px] flex-col items-center justify-center gap-4 rounded-2xl border border-dashed bg-muted/30 px-6 text-center">
          <div className="flex size-14 items-center justify-center rounded-full bg-destructive/10 text-destructive">
            <RefreshCw className="size-6" />
          </div>

          <div className="space-y-1">
            <h3 className="font-semibold">
              {t("banners.error_title")}
            </h3>
            <p className="max-w-md text-sm text-muted-foreground">
              {t("banners.error_description")}
            </p>
          </div>

          <Button
            onClick={() => refetch()}
            disabled={isFetching}
            variant="outline"
            className="gap-2"
          >
            <RefreshCw
              className={`size-4 ${isFetching ? "animate-spin" : ""}`}
            />
            {t("banners.retry")}
          </Button>
        </div>
      </section>
    );
  }



  return (
    <section  dir={isArabic ? "rtl" : "ltr"}
      className="container mx-auto px-4">

      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        plugins={[
        Autoplay({
          delay: 2000,
        }),
      ]}
        
        >
        <CarouselContent>
          {data?.map((banner: Banner) => (
              <CarouselItem key={banner.id} className="pl-0">
                <BannerSlide
                  banner={banner}
                  isArabic={isArabic}
                  cta={t("banners.shop_now")}
                />
              </CarouselItem>
            ))}
        </CarouselContent>
        {data && data?.length > 1 && (
            <>
              <CarouselPrevious
                className={`absolute top-1/2 z-20 size-10 -translate-y-1/2 border-white/20 bg-black/30 text-white backdrop-blur-md hover:bg-black/50 hover:text-white ${
                  isArabic ? "right-4 left-auto" : "left-4"
                }`}
              />

              <CarouselNext
                className={`absolute top-1/2 z-20 size-10 -translate-y-1/2 border-white/20 bg-black/30 text-white backdrop-blur-md hover:bg-black/50 hover:text-white ${
                  isArabic ? "left-4 right-auto" : "right-4"
                }`}
              />
            </>
          )}
        {/* <CarouselPrevious />
        <CarouselNext /> */}
      </Carousel>
    </section>
  );
}



