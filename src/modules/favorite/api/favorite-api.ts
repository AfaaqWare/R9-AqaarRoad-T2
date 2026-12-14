import apiClient from "@/services/ApiClient";
import { AddFavoriteResponse, FavoritePropertyResponse } from "../types/favoite.types";

export function ApiFavoriteProperty() {
  return apiClient.get<FavoritePropertyResponse>("/api/Favorites");
}

export function ApiRemoveFavorite(propertyId: string) {
  return apiClient.delete<void>(`/api/Favorites/${propertyId}`);
}

export function ApiAddFavorite(propertyId: string) {
  return apiClient.post<AddFavoriteResponse>(`/api/Favorites/${propertyId}`);
}
