"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProjectCard from "../../molecules/projects/ProjectCard";
import { useProperties } from "@/modules/guest/hooks/useProperties";

export default function ProjectsCardSection() {
  const [page, setPage] = useState(1);

  const locale = useLocale();
  const t = useTranslations("guest.projects.projectsCardSection");

  const { data, isLoading, isError, isFetching } = useProperties(page);

  if (isLoading && !data) {
    return (
      <section className="container mt-20 space-y-5">
        <div className="bg-muted h-8 w-64 animate-pulse rounded" />

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map(item => (
            <div key={item} className="bg-muted h-96 animate-pulse rounded-2xl" />
          ))}
        </div>
      </section>
    );
  }

  if (isError && !data) {
    return (
      <section className="container mt-20">
        <p className="text-destructive text-center">{t("error")}</p>
      </section>
    );
  }

  const properties = data?.items ?? [];
  const totalPages = data?.totalPages ?? 0;
  const totalCount = data?.totalCount ?? 0;

  const isArabic = locale === "ar";
  const pageNumbers =
    totalPages <= 5
      ? Array.from({ length: totalPages }, (_, index) => index + 1)
      : page <= 3
        ? [1, 2, 3, "...", totalPages]
        : page >= totalPages - 2
          ? [1, "...", totalPages - 2, totalPages - 1, totalPages]
          : [1, "...", page - 1, page, page + 1, "...", totalPages];
  return (
    <section className="flexSection container mt-20 space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-blue-dark text-2xl font-black">{t("title", { count: totalCount })}</h2>
      </div>

      {properties.length === 0 ? (
        <p className="text-field-text py-10 text-center">{t("empty")}</p>
      ) : (
        <>
          <div
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          >
            {properties.map(property => (
              <ProjectCard
                key={property.id}
                project={{
                  id: property.id,
                  primaryImage: property.primaryImage ?? "",
                  title: property.title,
                  location: [property.city, property.state].filter(Boolean).join("، "),
                  price: property.price,
                  currency: property.currency,
                  bedroomsCount: property.bedroomsCount ?? 0,
                  bathroomsCount: property.bathroomsCount ?? 0,
                  areaSize: property.areaSize,
                  status: property.status,
                }}
              />
            ))}
          </div>

          {totalPages > 1 && (
            <nav
              aria-label={t("pagination")}
              className="flex flex-wrap items-center justify-center gap-4 pt-16"
              dir={isArabic ? "rtl" : "ltr"}
            >
              <button
                type="button"
                onClick={() => setPage(current => current - 1)}
                disabled={page === 1 || isFetching}
                aria-label={isArabic ? "الصفحة السابقة" : "Previous page"}
                className="border-gold-normal bg-gold-light text-blue-normal hover:bg-gold-light-hover flex size-12 items-center justify-center rounded-md border transition disabled:cursor-not-allowed disabled:opacity-40"
              >
                {isArabic ? <ChevronRight size={22} /> : <ChevronLeft size={22} />}
              </button>

              {pageNumbers.map((pageNumber, index) =>
                pageNumber === "..." ? (
                  <span
                    key={`ellipsis-${index}`}
                    className="text-blue-normal flex size-12 items-center justify-center"
                  >
                    ...
                  </span>
                ) : (
                  <button
                    key={pageNumber}
                    type="button"
                    onClick={() => setPage(pageNumber as number)}
                    disabled={isFetching}
                    aria-current={page === pageNumber ? "page" : undefined}
                    className={`flex size-12 items-center justify-center rounded-md border font-semibold transition ${
                      page === pageNumber
                        ? "border-blue-dark bg-blue-dark text-white hover:bg-blue-dark-hover hover:text-white"
                        : "border-gold-normal bg-gold-light text-blue-normal hover:bg-gold-light-hover hover:text-blue-dark"
                    }`}
                  >
                    {pageNumber}
                  </button>
                )
              )}
              <button
                type="button"
                onClick={() => setPage(current => current + 1)}
                disabled={page >= totalPages || isFetching}
                aria-label={isArabic ? "الصفحة التالية" : "Next page"}
                className="border-gold-normal bg-gold-light text-blue-normal hover:bg-gold-light-hover flex size-12 items-center justify-center rounded-md border transition disabled:cursor-not-allowed disabled:opacity-40"
              >
                {isArabic ? <ChevronLeft size={22} /> : <ChevronRight size={22} />}
              </button>
            </nav>
          )}
        </>
      )}
    </section>
  );
}
