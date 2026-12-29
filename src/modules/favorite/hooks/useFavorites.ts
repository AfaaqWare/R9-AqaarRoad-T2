import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { useAuthStatus } from "@/modules/auth/hooks/useAuthStatus";
import { FavoritePropertyResponse } from "../types/favoite.types";
import { ApiAllFavoriteProperties } from "../api/favorite-api";

export function useFavorites(options: { enabled?: boolean } = {}) {
  const authStatus = useAuthStatus();

  return useApiQuery<FavoritePropertyResponse>({
    queryKey: ["favorites"],
    queryFn: ApiAllFavoriteProperties,
    options: { enabled: authStatus === "authenticated" && (options.enabled ?? true) },
  });
}
