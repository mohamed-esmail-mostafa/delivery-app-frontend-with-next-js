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
import { Skeleton } from "../../ui/skeleton";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { useMemo } from "react";
import useImports from "@/hooks/use-imports";
import HomeBannerSlide from "./home-banner-slide";









export default function HomeBannersSection() {
  const { t, i18n } = useTranslation("home");
  const { isArabic } = useImports()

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
        <Skeleton className="h-80 w-full rounded-3xl sm:h-100 lg:h-120" />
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
    <section dir={isArabic ? "rtl" : "ltr"}
      className="container mx-auto ">

      <Carousel
        opts={{
          align: "start",
          loop: true,
          direction: isArabic ? "rtl" : "ltr",
        }}
        plugins={data && data.length > 1 ? [autoplay] : []}
        className="w-full"
      >
        <CarouselContent className=" p-1">
          {data?.filter((banner: Banner) => banner.isPublished).map((banner: Banner) => (
            <CarouselItem key={banner.id} className="basis-full pl-0 mx-2 h-56">
              <HomeBannerSlide
                banner={banner}
                isArabic={isArabic}
                cta={t("banners.shop_now")}
              />
            </CarouselItem>
          ))}
        </CarouselContent>

        {data && data.filter((banner: Banner) => banner.isPublished).length > 1 && (
          <>
            <CarouselPrevious
              className={`absolute top-1/2 z-20 size-10 -translate-y-1/2 border-white/20 bg-black/30 text-white backdrop-blur-md hover:bg-black/50 hover:text-white ${isArabic ? "right-4 left-auto" : "left-4"
                }`}
            />

            <CarouselNext
              className={`absolute top-1/2 z-20 size-10 -translate-y-1/2 border-white/20 bg-black/30 text-white backdrop-blur-md hover:bg-black/50 hover:text-white ${isArabic ? "left-4 right-auto" : "right-4"
                }`}
            />
          </>
        )}
      </Carousel>
    </section>
  );
}



