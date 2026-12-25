export type Purpose = "Sale" | "Rent";
export type AreaUnit = "SquareMeter" | "SquareFoot";

export interface Property {
  id: string;
  sellerId: string;
  title: string;
  purpose: Purpose;
  status: string;
  propertyType: string;
  price: number;
  currency: string;
  areaSize: number;
  areaUnit: AreaUnit;
  rentPeriod: string | null;
  bedroomsCount: number | null;
  bathroomsCount: number | null;
  primaryImage: string | null;
  city: string;
  state: string;
  publishedAtUtc: string | null;
  isFavorited: boolean | null;
}

export interface PropertiesResponse {
  items: Property[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}
