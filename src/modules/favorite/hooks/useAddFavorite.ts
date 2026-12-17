"use client";

import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { ApiAddFavorite } from "../api/favorite-api";
import { AddFavoriteResponse } from "../types/favoite.types";

export function useAddFavorite() {
  return useApiMutation<string, AddFavoriteResponse>({
    mutationFn: ApiAddFavorite,
  });
}
