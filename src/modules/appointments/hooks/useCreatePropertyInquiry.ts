"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { createPropertyInquiry } from "../api/appointments-api";
import type {
  CreatePropertyInquiryRequest,
  PropertyInquiryResponse,
} from "../types/appointment.types";

export function useCreatePropertyInquiry() {
  const queryClient = useQueryClient();

  return useApiMutation<CreatePropertyInquiryRequest, PropertyInquiryResponse>({
    mutationFn: createPropertyInquiry,
    options: {
      onSuccess: () =>
        void queryClient.invalidateQueries({ queryKey: ["appointments"] }),
    },
  });
}
