"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { toggleFavoriteProperty } from "../api/toggleFavoriteProperty";
import { HeartButtonProps, HeartResponse } from "../types/specialPropertyTypes";
import { toast } from "sonner";
import { useTranslations } from "next-intl";

interface UseToggleFavoriteProps {
  onMutateCallback?: () => void;
  onErrorCallback?: () => void;
}

export function useFavProperty({ onMutateCallback, onErrorCallback }: UseToggleFavoriteProps = {}) {
  const queryClient = useQueryClient();
  const t = useTranslations("guest.home.favorite-message")
  return useApiMutation<HeartButtonProps, HeartResponse>({
    mutationFn: toggleFavoriteProperty,
    options: {
      onMutate: () => {
        onMutateCallback?.();
      },
      onSuccess: (res) => {
        if (res?.propertyId) {
          toast.success(t("add"), { position: "top-center" });
        } else {
          toast.error(t("remove"), { position: "top-center" });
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
