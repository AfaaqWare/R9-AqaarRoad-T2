"use client";

import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { getPropertyById } from "../api/properties-api";

export function usePropertyDetails(id: string) {
  return useApiQuery({
    queryKey: ["property", id],
    queryFn: () => getPropertyById(id),
    options: {
      enabled: Boolean(id),
    },
  });
}
