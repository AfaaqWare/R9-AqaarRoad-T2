import type { Filters } from "@/lib/filters";
import SortSelect from "../molecules/SortSelect";

export default function ResultsHeader({ total, filters, locale }: { total: number; filters: Filters; locale: "ar" | "en" }) {
  const heading = filters.purpose === "Rent" ? (locale === "en" ? "for rent" : "للإيجار") : filters.purpose === "Sale" ? (locale === "en" ? "for sale" : "للبيع") : (locale === "en" ? "Available" : "متاح");

  return (
    <header className="flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-xl font-bold text-foreground">{total} {locale === "en" ? "properties" : "عقار"} {heading}</h1>
      <SortSelect filters={filters} />
    </header>
  );
}
