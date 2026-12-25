"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import Select from "../atoms/Select";
import FormField from "../molecules/FormField";
import { Filters, parseFilters, toHref } from "@/modules/properties/utils/filters";
import { cityLabel, PROPERTY_TYPES } from "@/modules/properties/utils/constants";
import { useLocale, useTranslations } from "next-intl";

const BEDROOMS = [1, 2, 3, 4, 5].map(n => ({ value: n, label: `${n}+` }));

export default function FilterBar({ filters, cities }: { filters: Filters; cities: string[] }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [validationError, setValidationError] = useState(false);
  const t = useTranslations("propertiesPage");
  const locale = useLocale() === "en" ? "en" : "ar";

  const navigate = (href: string) => startTransition(() => router.push(href, { scroll: false }));

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const values: Record<string, string> = {};
    new FormData(e.currentTarget).forEach((value, key) => (values[key] = String(value)));
    // Price ranges must be tied to a currency.
    if ((values.minPrice || values.maxPrice) && !values.currency) {
      setValidationError(true);
      return;
    }
    setValidationError(false);
    // A new search always starts from page 1.
    navigate(toHref(parseFilters({ ...values, sort: filters.sort })));
  }

  return (
    <form
      onSubmit={onSubmit}
      className="border-border bg-card grid gap-4 rounded-2xl border p-5 shadow-md sm:grid-cols-2 lg:grid-cols-4"
    >
      <FormField label={t("filter.location")}>
        <Select
          name="city"
          defaultValue={filters.city}
          placeholder={t("filter.allAreas")}
          options={cities.map(c => ({ value: c, label: cityLabel(c, locale) }))}
        />
      </FormField>

      <FormField label={t("filter.purpose")}>
        <Select
          name="purpose"
          defaultValue={filters.purpose}
          placeholder={t("filter.anyPurpose")}
          options={[
            { value: "Sale", label: t("filter.sale") },
            { value: "Rent", label: t("filter.rent") },
          ]}
        />
      </FormField>

      <FormField label={t("filter.type")}>
        <Select
          name="type"
          defaultValue={filters.type}
          placeholder={t("filter.allTypes")}
          options={PROPERTY_TYPES.map(type => ({
            value: type.id,
            label: locale === "en" ? type.name : type.label,
          }))}
        />
      </FormField>

      <FormField label={t("filter.bedrooms")}>
        <Select
          name="bedrooms"
          defaultValue={filters.bedrooms}
          placeholder={t("filter.anyBedrooms")}
          options={BEDROOMS}
        />
      </FormField>

      <FormField label={t("filter.currency")}>
        <Select
          name="currency"
          defaultValue={filters.currency}
          placeholder={t("filter.allCurrencies")}
          options={[
            { value: "EGP", label: t("filter.egp") },
            { value: "SAR", label: t("filter.sar") },
          ]}
        />
      </FormField>

      {validationError && (
        <p role="alert" className="text-destructive text-sm sm:col-span-2 lg:col-span-4">
          {t("filter.priceCurrencyRequired")}
        </p>
      )}

      <FormField label={t("filter.minPrice")}>
        <Input
          name="minPrice"
          type="number"
          min={0}
          defaultValue={filters.minPrice}
          placeholder="0"
        />
      </FormField>

      <FormField label={t("filter.maxPrice")}>
        <Input
          name="maxPrice"
          type="number"
          min={0}
          defaultValue={filters.maxPrice}
          placeholder={t("filter.noLimit")}
        />
      </FormField>

      <div className="flex items-end gap-2">
        <Button
          type="submit"
          disabled={pending}
          className="h-10 px-4 transition-transform hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-md"
        >
          {pending ? t("filter.searching") : t("filter.search")}
        </Button>
        <Button
          type="button"
          variant="outline"
          className="h-10 px-4 transition-transform hover:-translate-y-0.5 hover:bg-muted hover:shadow-md"
          onClick={() => navigate(toHref(parseFilters({})))}
        >
          {t("filter.clear")}
        </Button>
      </div>
    </form>
  );
}
