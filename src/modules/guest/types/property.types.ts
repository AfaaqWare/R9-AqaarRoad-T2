export interface PropertySummary {
  id: string;
  title: string;
  purpose: string;
  status: string;
  propertyType: string;
  price: number;
  currency: string;
  areaSize: number;
  areaUnit: string;
  bedroomsCount: number | null;
  bathroomsCount: number | null;
  primaryImage: string | null;
  city: string;
  state: string;
  publishedAtUtc: string | null;
  isFavorited: boolean | null;
}

export interface PropertiesResponse {
  items: PropertySummary[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}

export interface PropertyMedia {
  id: string;
  type: string;
  url: string;
  contentType: string | null;
  sortOrder: number;
  isPrimary: boolean;
}

export interface PropertyDetails {
  id: string;
  sellerId: string;
  title: string;
  description: string;
  classification: {
    propertyTypeId: string;
    propertyTypeName: string;
    isResidential: boolean;
    purpose: string;
  };
  pricing: {
    price: number;
    currency: string;
    rentPeriod: string | null;
  };
  areaSize: number;
  areaUnit: string;
  bedroomsCount: number | null;
  bathroomsCount: number | null;
  location: {
    address: string;
    city: string;
    state: string;
    country: string;
    postalCode: string | null;
    latitude: number | null;
    longitude: number | null;
  };
  listing: {
    status: string;
    publishedAtUtc: string | null;
    publicationState?: string | null;
  };
  media: PropertyMedia[];
  isFavorited: boolean | null;
}
