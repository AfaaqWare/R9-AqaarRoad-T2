"use client";

import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { useAuthStatus } from "@/modules/auth/hooks/useAuthStatus";
import { getAppointments } from "../api/appointments-api";
import type {
  GetAppointmentsParams,
  PaginatedAppointmentsResponse,
} from "../types/appointment.types";

export function useAppointments(
  params?: GetAppointmentsParams,
  options: { enabled?: boolean } = {}
) {
  const authStatus = useAuthStatus();

  return useApiQuery<PaginatedAppointmentsResponse>({
    queryKey: ["appointments", params],
    queryFn: () => getAppointments(params),
    options: {
      enabled: authStatus === "authenticated" && (options.enabled ?? true),
    },
  });
}
