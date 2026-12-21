import type { PropertyTypeStepValues } from "../types/property-type-step.types";

export const LISTING_TYPES = ["Project", "Rent", "Sale"] as const;

export const PROPERTY_TYPES = ["Apartment", "Villa", "Office", "Shop", "Land", "Compound"] as const;

export const DEFAULT_PROPERTY_TYPE_VALUES: PropertyTypeStepValues = {
  listingType: null,
  propertyType: null,
};
