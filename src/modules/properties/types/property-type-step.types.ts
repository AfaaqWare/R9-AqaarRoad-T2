import type { LISTING_TYPES } from "../utils/property-type-step";
import type { PROPERTY_TYPES } from "../utils/property-type-step";

export type ListingType = (typeof LISTING_TYPES)[number];

export type PropertyType = (typeof PROPERTY_TYPES)[number];

export interface PropertyTypeStepValues {
  listingType: ListingType | null;
  propertyType: PropertyType | null;
}
