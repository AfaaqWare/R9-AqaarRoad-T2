import apiClient from "@/services/ApiClient";
import { HeartButtonProps, HeartResponse } from "../types/specialPropertyTypes";

export function toggleFavoriteProperty({ propertyId, isFavorited }: HeartButtonProps) {
  if (isFavorited) {
    return apiClient.delete<HeartResponse>(`/api/Favorites/${propertyId}`);
  } else {
    return apiClient.post<HeartResponse>(`/api/Favorites/${propertyId}`);
  }
}
