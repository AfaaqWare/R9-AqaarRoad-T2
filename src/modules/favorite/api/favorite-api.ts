import apiClient from "@/services/ApiClient";
import { AddFavoriteResponse, FavoritePropertyResponse } from "../types/favoite.types";

export async function ApiAllFavoriteProperties(): Promise<FavoritePropertyResponse> {
  const firstPage = await apiClient.get<FavoritePropertyResponse>("/api/Favorites", { page: 1 });
  const items = [...firstPage.items];

  for (let page = 2; page <= firstPage.totalPages; page++) {
    const response = await apiClient.get<FavoritePropertyResponse>("/api/Favorites", { page });
    items.push(...response.items);
  }

  return { ...firstPage, items };
}

export function ApiRemoveFavorite(propertyId: string) {
  return apiClient.delete<void>(`/api/Favorites/${propertyId}`);
}

export function ApiAddFavorite(propertyId: string) {
  return apiClient.post<AddFavoriteResponse>(`/api/Favorites/${propertyId}`);
}
