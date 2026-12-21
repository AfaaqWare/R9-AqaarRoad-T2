export interface FavoriteProperty {
  propertyId: string;
  title: string;
  purpose: string;
  status: string;
  propertyType: string;
  price: number;
  currency: string;
  areaSize: number;
  bedroomsCount: number;
  bathroomsCount: number;
  primaryImage: string | null;
  city: string;
  state: string;
  publishedAtUtc: string;
  favoritedAtUtc: string;
}

export interface FavoritePropertyResponse {
  items: FavoriteProperty[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}

export interface AddFavoriteResponse {
  propertyId: string;
  favoritedAtUtc: string;
}
