"use client";

import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { getProperties } from "../api/properties-api";

export function useProperties(page: number) {
  return useApiQuery({
    queryKey: ["properties", page],
    queryFn: () => getProperties(page),
    options: {
      placeholderData: (previousData) => previousData,
      staleTime: 30_000,
    },
  });
}


