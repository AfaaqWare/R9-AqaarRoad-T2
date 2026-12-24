"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/shared/components/ui/carousel";
import SpecialPropertyCard from "./SpecialPropertyCard";
import { useLocale } from "next-intl";
import type { CarouselPropertyProps } from "@/modules/guest/types/specialPropertyTypes";
import { useProperties } from "@/modules/guest/hooks/useProperties";
import { Spinner } from "@/shared/components/ui/spinner";
import EmptyResultState from "@/shared/components/molucules/EmptyResultState";

export function CarouselProperty({ header }: CarouselPropertyProps) {
  const locale = useLocale();
  const isRTL = locale === "ar";
  const direction = isRTL ? "rtl" : "ltr";

  const { data, isError, isLoading } = useProperties();
  const properties = data?.items ?? [];
  if (isError) {
    return <EmptyResultState />;
  }

  return (
    <>
      <Carousel
        dir={direction}
        opts={{
          align: "start",
          loop: true,
          direction: direction,
        }}
        className="mx-auto w-full max-w-6xl"
      >
        <div className="mb-6 flex items-center justify-between gap-4">
          {header}
          <div className="flex items-center gap-2 ltr:justify-end rtl:justify-end">
            <CarouselPrevious className="static border-0" />
            <CarouselNext className="static border-0" />
          </div>
        </div>
        {}
        {isLoading ? (
          <div className="flex items-center justify-center">
            <Spinner className="size-20" />
          </div>
        ) : (
          <CarouselContent>
            {properties?.map(property => {
              const { id } = property;
              return (
                <CarouselItem className="md:basis-1/2 lg:basis-1/3" key={id}>
                  <div className="p-1">
                    <SpecialPropertyCard property={property} />
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
        )}
      </Carousel>
    </>
  );
}
