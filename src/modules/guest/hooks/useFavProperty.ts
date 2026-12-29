"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { HeartButtonProps } from "../types/specialPropertyTypes";
import { toast } from "sonner";
import { useTranslations } from "next-intl";
import { ApiAddFavorite, ApiRemoveFavorite } from "@/modules/favorite/api/favorite-api";
import { AddFavoriteResponse } from "@/modules/favorite/types/favoite.types";

interface UseToggleFavoriteProps {
  onMutateCallback?: () => void;
  onErrorCallback?: () => void;
}

export function useFavProperty({ onMutateCallback, onErrorCallback }: UseToggleFavoriteProps = {}) {
  const queryClient = useQueryClient();
  const t = useTranslations("guest.home.favorite-message");
  return useApiMutation<HeartButtonProps, AddFavoriteResponse | void>({
    mutationFn: ({ propertyId, isFavorited }: HeartButtonProps) => {
      if (isFavorited) {
        return ApiRemoveFavorite(propertyId);
      } else {
        return ApiAddFavorite(propertyId);
      }
    },
    options: {
      onMutate: () => {
        onMutateCallback?.();
      },
      onSuccess: res => {
        if (res?.propertyId) {
          toast.success(t("add"), { position: "top-center" });
        } else {
          toast.success(t("remove"), { position: "top-center" });
        }
        queryClient.invalidateQueries({ queryKey: ["favProperties"] });
        queryClient.invalidateQueries({ queryKey: ["favorites"] });
      },
      onError: () => {
        onErrorCallback?.();
        toast.error(t("error"), { position: "top-center" });
      },
    },
  });
}
