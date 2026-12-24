import { getTranslations } from "next-intl/server";
import type { Filters } from "@/lib/filters";
import SortSelect from "../molecules/SortSelect";

export default async function ResultsHeader({ total, filters }: { total: number; filters: Filters }) {
  const t = await getTranslations("propertiesPage");
  const purpose = filters.purpose === "Rent" ? t("results.rent") : filters.purpose === "Sale" ? t("results.sale") : t("results.available");
  return <header className="flex flex-wrap items-center justify-between gap-3"><h1 className="text-xl font-bold text-foreground">{t("results.count", { count: total })} {purpose}</h1><SortSelect filters={filters} /></header>;
}
