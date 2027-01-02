"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { MapPin, BedDouble, Bath, Ruler, ChevronLeft, ChevronRight, Building2 } from "lucide-react";
import partnerImage from "@/assets/images/partners/partner.png";
import { usePropertyDetails } from "@/modules/guest/hooks/usePropertyDetails";

interface PropertyDetailsViewProps {
  id: string;
}

export default function PropertyDetailsView({ id }: PropertyDetailsViewProps) {
  const locale = useLocale();
  const isArabic = locale === "ar";
  const t = useTranslations("guest.propertyDetails");
  const { data: property, isLoading, isError } = usePropertyDetails(id);
  const [activeImage, setActiveImage] = useState(0);
  const formatNumber = (value: number) => new Intl.NumberFormat(locale).format(value);

  if (isLoading) {
    return (
      <main className="min-h-screen bg-white">
        <div className="container mx-auto space-y-8 px-4 py-10">
          <div className="bg-muted h-12 animate-pulse rounded-lg" />
          <div className="bg-muted aspect-2/1 animate-pulse rounded-xl" />
          <div className="bg-muted h-48 animate-pulse rounded-xl" />
        </div>
      </main>
    );
  }

  if (isError || !property) {
    return (
      <main className="min-h-screen bg-white">
        <div className="container mx-auto px-4 py-20 text-center">
          <p className="text-destructive text-lg font-semibold">{t("error")}</p>
        </div>
      </main>
    );
  }

  const images = [...(property.media ?? [])]
    .filter(item => item.type?.toLowerCase() === "image" && Boolean(item.url))
    .sort((a, b) => {
      if (a.isPrimary !== b.isPrimary) {
        return a.isPrimary ? -1 : 1;
      }

      return a.sortOrder - b.sortOrder;
    });

  const safeActiveImage = Math.min(activeImage, Math.max(images.length - 1, 0));

  const formatPrice = new Intl.NumberFormat(locale, {
    style: "currency",
    currency: property.pricing.currency,
    maximumFractionDigits: 0,
  }).format(property.pricing.price);

  const statusKey = `status.${property.listing.status}`;

  const statusLabel = t.has(statusKey) ? t(statusKey) : property.listing.status;

  const previousImage = () => {
    setActiveImage(current => (current === 0 ? images.length - 1 : current - 1));
  };

  const nextImage = () => {
    setActiveImage(current => (current === images.length - 1 ? 0 : current + 1));
  };

  return (
    <main dir={isArabic ? "rtl" : "ltr"} className="min-h-screen bg-white">
      <div className="container mx-auto space-y-10 px-4 py-8 md:py-10">
        <nav
          aria-label={t("breadcrumb")}
          className="flex items-center gap-2 bg-(--gold-light) px-5 py-4 text-sm"
        >
          <Link href="/projects" className="text-field-text hover:text-blue-dark transition">
            {t("breadcrumbProjects")}
          </Link>
          <span className="text-gold-normal">/</span>
          <span className="text-blue-dark font-bold">{property.title}</span>
        </nav>

        <section className="space-y-4">
          {images.length > 0 ? (
            <>
              <div className="relative aspect-2/1 overflow-hidden rounded-xl bg-white">
                <Image
                  src={images[safeActiveImage].url}
                  alt={property.title}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 1200px"
                  className="object-cover"
                />

                <span className="bg-blue-normal absolute inset-e-5 top-5 rounded-full px-4 py-2 text-xs font-bold text-white shadow-sm">
                  {statusLabel}
                </span>
              </div>
              {images.length > 1 && (
                <div className="flex items-center gap-3 md:gap-5">
                  <button
                    type="button"
                    onClick={previousImage}
                    aria-label={t("previousImage")}
                    className="text-blue-dark hover:bg-bg-gold flex size-9 shrink-0 items-center justify-center rounded-full transition"
                  >
                    {isArabic ? (
                      <ChevronRight className="size-6" />
                    ) : (
                      <ChevronLeft className="size-6" />
                    )}
                  </button>
                  <div className="flex min-w-0 flex-1 gap-3 overflow-x-auto scroll-smooth py-1">
                    {images.map((image, index) => (
                      <button
                        key={image.id}
                        type="button"
                        onClick={() => setActiveImage(index)}
                        aria-label={t("showImage", {
                          number: index + 1,
                        })}
                        aria-pressed={safeActiveImage === index}
                        className={`relative aspect-4/3 w-28 shrink-0 overflow-hidden rounded-lg border-2 transition md:w-40 ${
                          safeActiveImage === index
                            ? "border-(--gold-normal)"
                            : "border-transparent hover:border-(--gold-normal)"
                        }`}
                      >
                        <Image
                          src={image.url}
                          alt={`${property.title} - ${index + 1}`}
                          fill
                          sizes="160px"
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={nextImage}
                    aria-label={t("nextImage")}
                    className="text-blue-dark hover:bg-bg-gold flex size-9 shrink-0 items-center justify-center rounded-full transition"
                  >
                    {isArabic ? (
                      <ChevronLeft className="size-6" />
                    ) : (
                      <ChevronRight className="size-6" />
                    )}
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-field-text flex aspect-2/1 flex-col items-center justify-center gap-3 rounded-xl bg-(--gold-light)">
              <Building2 className="text-gold-normal size-12" />
              <p className="font-semibold">{t("galleryEmpty")}</p>
            </div>
          )}
        </section>

        <section className="rounded-xl bg-(--gold-light) px-5 py-7 md:px-8 md:py-9">
          <div className="flex flex-col justify-between gap-6 border-b border-(--gold-normal)/50 pb-6 md:flex-row md:items-center">
            <div className="space-y-2">
              <h1 className="text-blue-dark text-2xl leading-tight font-black md:text-3xl">
                {property.title}
              </h1>
              <div className="text-field-text flex items-center gap-2 text-sm md:text-base">
                <MapPin className="text-gold-normal size-4 shrink-0" />
                <span>
                  {[property.location.address, property.location.city, property.location.state]
                    .filter(Boolean)
                    .join("، ")}
                </span>
              </div>
            </div>
            <div className="shrink-0 md:min-w-56">
              <p className="text-field-text mb-1 text-sm font-semibold">{t("price")}</p>
              <p className="text-blue-dark text-2xl font-bold md:text-3xl">{formatPrice}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 border-b border-(--gold-normal)/50 py-5 md:grid-cols-4">
            <div className="flex flex-col items-center justify-center gap-2 px-2 py-4 text-center">
              <Ruler className="text-gold-normal size-6" />
              <p className="text-blue-dark text-xl font-semibold md:text-2xl">
                {formatNumber(property.areaSize)} {t("m2")}
              </p>
              <p className="text-field-text text-sm md:text-base">{t("area")}</p>
            </div>
            <div className="flex flex-col items-center justify-center gap-2 border-s border-(--gold-normal)/40 px-2 py-4 text-center">
              <Building2 className="text-gold-normal size-6" />
              <p className="text-blue-dark text-lg font-semibold md:text-2xl">
                {property.classification.propertyTypeName}
              </p>
              <p className="text-field-text text-sm md:text-base">{t("propertyType")}</p>
            </div>
            <div className="flex flex-col items-center justify-center gap-2 border-t border-(--gold-normal)/40 px-2 py-4 text-center md:border-s md:border-t-0">
              <BedDouble className="text-gold-normal size-6" />
              <p className="text-blue-dark text-xl font-semibold md:text-2xl">
                {property.bedroomsCount === null ? "—" : formatNumber(property.bedroomsCount)}
              </p>
              <p className="text-field-text text-sm md:text-base">{t("bedrooms")}</p>
            </div>
            <div className="flex flex-col items-center justify-center gap-2 border-s border-t border-(--gold-normal)/40 px-2 py-4 text-center md:border-t-0">
              <Bath className="text-gold-normal size-6" />
              <p className="text-blue-dark text-xl font-semibold md:text-2xl">
                {property.bathroomsCount === null ? "—" : formatNumber(property.bathroomsCount)}
              </p>
              <p className="text-field-text text-sm md:text-base">{t("bathrooms")}</p>
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-(--gold-normal)/50 bg-white px-5 py-8 md:px-8 md:py-10">
          <h2 className="text-blue-dark mb-5 text-xl font-black md:text-2xl">{t("description")}</h2>
          <p className="text-field-text leading-8 whitespace-pre-line">
            {property.description || t("noDescription")}
          </p>
        </section>

        <section className="grid grid-cols-1 gap-8 rounded-xl border border-(--gold-normal)/70 bg-(--gold-light) px-6 py-8 md:min-h-72 md:grid-cols-[minmax(0,1fr)_15rem] md:items-center md:gap-12 md:px-12">
          <div className="flex min-w-0 flex-1 flex-col gap-3">
            <h2 className="text-gold-dark text-start text-2xl font-bold">{t("seller.title")}</h2>
            <div className="flex items-start gap-5">
              <div className="bg-field relative flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-(--gold-normal) md:size-28">
                <Image
                  src={partnerImage}
                  alt={t("seller.imageAlt")}
                  fill
                  sizes="112px"
                  className="object-contain p-2"
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-5 text-start">
                <p className="text-blue-dark text-sm leading-7 whitespace-pre-line md:text-base">
                  {t("seller.description")}
                </p>
                <div className="text-blue-dark flex flex-wrap items-center justify-start gap-x-5 gap-y-2 text-xs md:text-sm">
                  <span>{t("seller.since")}</span>
                  <span>{t("seller.projects")}</span>
                  <span>{t("seller.verified")}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex w-full flex-col gap-4 md:w-60 md:shrink-0">
            <button
              type="button"
              disabled
              className="flex h-14 w-full items-center justify-center rounded-lg bg-[#e0e2e7] px-4 text-base font-medium text-[#232f46]"
            >
              {t("seller.bookViewing")}
            </button>
            <Link
              href="/contact"
              className="hover:bg-blue-dark flex h-14 w-full items-center justify-center rounded-lg bg-(--blue-normal) px-4 text-base font-medium text-white transition-colors"
            >
              {t("seller.contactUs")}
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}