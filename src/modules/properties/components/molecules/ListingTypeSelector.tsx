"use client";

import Text from "@/shared/components/atoms/Text";
import { useTranslations } from "next-intl";

import type { ListingType } from "../../types/property-type-step.types";
import { LISTING_TYPES } from "../../utils/property-type-step";

interface ListingTypeSelectorProps {
  value: ListingType | null;
  onChange: (value: ListingType) => void;
}

function ListingTypeSelector({ value, onChange }: ListingTypeSelectorProps) {
  const t = useTranslations("property.typeStep");

  const options = [
    { value: LISTING_TYPES[2], label: t("sale") },
    { value: LISTING_TYPES[1], label: t("rent") },
    { value: LISTING_TYPES[0], label: t("newProjects") },
  ];

  return (
    <section className="flex w-full flex-col gap-10">
      {/* Heading and description */}
      <div className="flex flex-col gap-3">
        <Text size="lg" weight="bold">
          {t("listingType")}
        </Text>

        <Text size="md" weight="medium" color="gray">
          {t("listingTypeDescription")}
        </Text>
      </div>

      {/* Listing type options */}
      <div className="flex flex-wrap gap-3">
        {options.map(option => {
          const isSelected = value === option.value;

          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange(option.value)}
              aria-pressed={isSelected}
              className={`focus-ring min-w-52.2 flex h-14.5 flex-1 items-center justify-center rounded-xl border px-4 text-[16px] font-bold transition-colors ${
                isSelected
                  ? "border-blue-dark bg-panel text-blue-dark"
                  : "bg-panel text-blue-dark hover:border-blue-dark border-transparent"
              } `}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default ListingTypeSelector;
