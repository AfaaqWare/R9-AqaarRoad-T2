"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import Button from "../atoms/Button";
import Input from "../atoms/Input";
import Select from "../atoms/Select";
import FormField from "../molecules/FormField";
import { Filters, parseFilters, toHref } from "@/lib/filters";
import { cityLabel, PROPERTY_TYPES } from "@/lib/constants";
import { useLocale, useTranslations } from "next-intl";

const BEDROOMS = [1, 2, 3, 4, 5].map((n) => ({ value: n, label: `${n}+` }));

export default function FilterBar({ filters, cities }: { filters: Filters; cities: string[] }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const t = useTranslations("propertiesPage");
  const locale = useLocale() === "en" ? "en" : "ar";

  const navigate = (href: string) => startTransition(() => router.push(href, { scroll: false }));

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const values: Record<string, string> = {};
    new FormData(e.currentTarget).forEach((value, key) => (values[key] = String(value)));
    // A new search always starts from page 1.
    navigate(toHref(parseFilters({ ...values, sort: filters.sort })));
  }

  return (
    <form onSubmit={onSubmit}
      className="grid gap-4 rounded-2xl border border-border bg-card p-5 shadow-md sm:grid-cols-2 lg:grid-cols-4">
      <FormField label={t("filter.location")}>
        <Select name="city" defaultValue={filters.city} placeholder={t("filter.allAreas")}
          options={cities.map((c) => ({ value: c, label: cityLabel(c, locale) }))} />
      </FormField>

      <FormField label={t("filter.purpose")}>
        <Select name="purpose" defaultValue={filters.purpose} placeholder={t("filter.anyPurpose")} options={[{ value: "Sale", label: t("filter.sale") }, { value: "Rent", label: t("filter.rent") }]} />
      </FormField>

      <FormField label={t("filter.type")}>
        <Select name="type" defaultValue={filters.type} placeholder={t("filter.allTypes")}
          options={PROPERTY_TYPES.map((type) => ({ value: type.id, label: locale === "en" ? type.name : type.label }))} />
      </FormField>

      <FormField label={t("filter.bedrooms")}>
        <Select name="bedrooms" defaultValue={filters.bedrooms} placeholder={t("filter.anyBedrooms")} options={BEDROOMS} />
      </FormField>

      <FormField label={t("filter.currency")}>
        <Select name="currency" defaultValue={filters.currency} placeholder={t("filter.allCurrencies")} options={[{ value: "EGP", label: t("filter.egp") }, { value: "SAR", label: t("filter.sar") }]} />
      </FormField>

      <FormField label={t("filter.minPrice")}>
        <Input name="minPrice" type="number" min={0} defaultValue={filters.minPrice} placeholder="0" />
      </FormField>

      <FormField label={t("filter.maxPrice")}>
        <Input name="maxPrice" type="number" min={0} defaultValue={filters.maxPrice} placeholder={t("filter.noLimit")} />
      </FormField>

      <div className="flex items-end gap-2">
        <Button disabled={pending}>{pending ? t("filter.searching") : t("filter.search")}</Button>
        <Button type="button" variant="outline" onClick={() => navigate(toHref(parseFilters({})))}>
          {t("filter.clear")}
        </Button>
      </div>
    </form>
  );
}
