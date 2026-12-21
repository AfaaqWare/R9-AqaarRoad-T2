"use client";

import { useState } from "react";
import { ArrowLeft } from "lucide-react";

import ListingTypeSelector from "../molecules/ListingTypeSelector";
import PropertyTypeSelector from "../molecules/PropertyTypeSelector";

import { DEFAULT_PROPERTY_TYPE_VALUES } from "../../utils/property-type-step";

import type { PropertyTypeStepValues } from "../../types/property-type-step.types";
import { useTranslations } from "next-intl";

export default function PropertyTypeStep() {
  const t = useTranslations("property.typeStep");
  const [values, setValues] = useState<PropertyTypeStepValues>(DEFAULT_PROPERTY_TYPE_VALUES);

  const canContinue = values.listingType !== null && values.propertyType !== null;

  const handleNext = () => {
    if (!canContinue) return;

    console.log("Selected property type step values:", values);
  };

  return (
    <div className="flex w-full flex-col gap-8">
      {/* Listing Type */}
      <ListingTypeSelector
        value={values.listingType}
        onChange={listingType =>
          setValues(prev => ({
            ...prev,
            listingType,
          }))
        }
      />

      {/* Property Type */}
      <PropertyTypeSelector
        value={values.propertyType}
        onChange={propertyType =>
          setValues(prev => ({
            ...prev,
            propertyType,
          }))
        }
      />

      {/* Next Button */}
      <div className="flex justify-start pt-2">
        <button
          type="button"
          onClick={handleNext}
          disabled={!canContinue}
          className="bg-blue-dark focus-ring inline-flex h-12 min-w-36 items-center justify-center gap-2 rounded-xl px-8 text-base font-bold text-white transition-colors hover:bg-[#1c2638] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <span>{t("next")}</span>
          <ArrowLeft size={18} />
        </button>
      </div>
    </div>
  );
}
