import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { applyFilters, parseFilters, type SearchParams } from "@/modules/properties/utils/filters";
import FilterBar from "@/modules/properties/components/organism/FilterBar";
import Pagination from "@/modules/properties/components/organism/Pagination";
import PropertyGrid from "@/modules/properties/components/organism/PropertyGrid";
import ResultsHeader from "@/modules/properties/components/organism/ResultsHeader";
import { getProperties } from "@/modules/properties/services/properties.service";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("propertiesPage");
  return { title: t("metadataTitle"), description: t("metadataDescription") };
}

export default async function PropertiesPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const filters = parseFilters(await searchParams);
  const locale = (await getLocale()) as "ar" | "en";
  const result = await getProperties();
  const { items, total, totalPages, page } = applyFilters(result.items, filters);
  const cities = [...new Set(result.items.flatMap(p => [p.city, p.state]))].filter(
    c => c && c !== "Egypt"
  );

  return (
    <div className="bg-background min-h-screen px-4 py-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <FilterBar
          key={JSON.stringify({
            city: filters.city,
            purpose: filters.purpose,
            type: filters.type,
            bedrooms: filters.bedrooms,
            currency: filters.currency,
            minPrice: filters.minPrice,
            maxPrice: filters.maxPrice,
          })}
          filters={filters}
          cities={cities}
        />
        <ResultsHeader total={total} filters={filters} />
        <PropertyGrid properties={items} locale={locale} error={result.error} />
        {!result.error && <Pagination filters={filters} page={page} totalPages={totalPages} />}
      </div>
    </div>
  );
}
