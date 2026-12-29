"use client";

import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { useQueryClient } from "@tanstack/react-query";
import { ApiAddFavorite } from "../api/favorite-api";
import { AddFavoriteResponse } from "../types/favoite.types";

export function useAddFavorite() {
  const queryClient = useQueryClient();

  return useApiMutation<string, AddFavoriteResponse>({
    mutationFn: ApiAddFavorite,
    options: { onSuccess: () => void queryClient.invalidateQueries({ queryKey: ["favorites"] }) },
  });
}
