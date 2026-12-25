import { getTranslations } from "next-intl/server";
import type { Filters } from "@/modules/properties/utils/filters";
import SortSelect from "../molecules/SortSelect";

export default async function ResultsHeader({
  total,
  filters,
}: {
  total: number;
  filters: Filters;
}) {
  const t = await getTranslations("propertiesPage");
  const purpose =
    filters.purpose === "Rent" ? "rent" : filters.purpose === "Sale" ? "sale" : "available";
  return (
    <header className="flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-foreground text-xl font-bold">
        {t("results.heading", {
          count: total,
          countDisplay: total.toLocaleString("en-US"),
          purpose,
        })}
      </h1>
      <SortSelect filters={filters} />
    </header>
  );
}
