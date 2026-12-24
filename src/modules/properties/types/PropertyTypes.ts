export type Purpose = "Sale" | "Rent";

export interface Property {
  id: string;
  sellerId: string;
  title: string;
  /** Optional English title supplied by the API for English listings. */
  titleEn?: string;
  purpose: Purpose;
  status: string;
  propertyType: string;
  price: number;
  currency: string;
  areaSize: number;
  areaUnit: string;
  rentPeriod: string | null;
  bedroomsCount: number;
  bathroomsCount: number;
  primaryImage: string | null;
  city: string;
  state: string;
  publishedAtUtc: string;
  isFavorited: boolean | null;
}

export interface PropertiesResponse {
  items: Property[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}
