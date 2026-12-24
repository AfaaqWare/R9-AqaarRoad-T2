import { applyFilters, parseFilters, type SearchParams } from "@/lib/filters";
import FilterBar from "@/modules/properties/components/organism/FilterBar";
import Pagination from "@/modules/properties/components/organism/Pagination";
import PropertyGrid from "@/modules/properties/components/organism/PropertyGrid";
import ResultsHeader from "@/modules/properties/components/organism/ResultsHeader";
import { getProperties } from "@/modules/properties/services/properties.service";
import { Cairo } from "next/font/google";
import { getLocale } from "next-intl/server";


const cairo = Cairo({ subsets: ["arabic", "latin"] });

export default async function PropertiesPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const filters = parseFilters(await searchParams);
  const locale = (await getLocale()) as "ar" | "en";
  const all = await getProperties();
  const { items, total, totalPages, page } = applyFilters(all, filters);
  const cities = [...new Set(all.flatMap((p) => [p.city, p.state]))].filter((c) => c && c !== "Egypt");

  return (
    <main className={`${cairo.className} min-h-screen bg-background px-4 py-8`}>
      <div className="mx-auto max-w-6xl space-y-6">
        {/* key: reset the inputs when the URL changes (back button, clear) */}
        <FilterBar key={JSON.stringify({ ...filters, page: 0, sort: "" })} filters={filters} cities={cities} />

        <ResultsHeader total={total} filters={filters} locale={locale} />
        <PropertyGrid properties={items} locale={locale} />

        <Pagination filters={filters} page={page} totalPages={totalPages} locale={locale} />
      </div>
    </main>
  );
}
