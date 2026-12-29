"use client";

import Text from "@/shared/components/atoms/Text";
import { useTranslations } from "next-intl";

import type { PropertyType } from "../../types/property-type-step.types";
import { PROPERTY_TYPES } from "../../utils/property-type-step";

interface PropertyTypeSelectorProps {
  value: PropertyType | null;
  onChange: (value: PropertyType) => void;
}

const PROPERTY_TYPE_OPTIONS: Record<
  PropertyType,
  {
    icon: string;
    translationKey: "apartment" | "villa" | "office" | "commercialShop" | "land" | "compound";
  }
> = {
  Apartment: {
    icon: "🏢",
    translationKey: "apartment",
  },
  Villa: {
    icon: "🏡",
    translationKey: "villa",
  },
  Office: {
    icon: "🏛️",
    translationKey: "office",
  },
  Shop: {
    icon: "🏪",
    translationKey: "commercialShop",
  },
  Land: {
    icon: "🗺️",
    translationKey: "land",
  },
  Compound: {
    icon: "🏘️",
    translationKey: "compound",
  },
};

function PropertyTypeSelector({ value, onChange }: PropertyTypeSelectorProps) {
  const t = useTranslations("property.typeStep");

  return (
    <section className="flex w-full flex-col gap-2">
      {/* Heading */}
      <Text size="lg" weight="bold">
        {t("propertyType")}
      </Text>

      {/* Description */}
      <div className="h-6 pt-1">
        <Text size="md" color="gray">
          {t("propertyTypeDescription")}
        </Text>
      </div>

      {/* Property types grid */}
      <div className="pt-4">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {PROPERTY_TYPES.map(propertyType => {
            const isSelected = value === propertyType;
            const option = PROPERTY_TYPE_OPTIONS[propertyType];

            return (
              <button
                key={propertyType}
                type="button"
                onClick={() => onChange(propertyType)}
                aria-pressed={isSelected}
                className={`focus-ring flex min-h-24 w-full flex-col items-center justify-center gap-2 rounded-2xl border p-4 transition-colors ${
                  isSelected
                    ? "border-blue-dark bg-panel text-blue-dark"
                    : "bg-panel text-blue-dark hover:border-blue-dark border-transparent"
                } `}
              >
                <span className="text-[30px] leading-none" aria-hidden="true">
                  {option.icon}
                </span>

                <Text size="xs" weight="bold" align="center">
                  {t(option.translationKey)}
                </Text>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default PropertyTypeSelector;
