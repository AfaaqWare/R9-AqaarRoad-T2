"use client";

import { useRouter } from "next/navigation";

import Select from "../atoms/Select";
import { Filters, toHref } from "@/modules/properties/utils/filters";
import { SORT_OPTIONS } from "@/modules/properties/utils/constants";
import { useLocale, useTranslations } from "next-intl";

export default function SortSelect({ filters }: { filters: Filters }) {
  const router = useRouter();
  const t = useTranslations("propertiesPage");
  const locale = useLocale() === "en" ? "en" : "ar";

  return (
    <label className="border-border bg-card text-foreground flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-semibold">
      {t("sort")}:
      <Select
        options={SORT_OPTIONS.map(option => ({
          ...option,
          label: t(
            `sort${option.value === "newest" ? "Newest" : option.value === "price-asc" ? "PriceAsc" : option.value === "price-desc" ? "PriceDesc" : "AreaDesc"}`
          ),
        }))}
        value={filters.sort}
        onChange={e =>
          router.push(toHref({ ...filters, sort: e.target.value, page: 1 }), { scroll: false })
        }
        className={`bg-transparent outline-none ${locale === "en" ? "text-left" : "text-right"}`}
      />
    </label>
  );
}
