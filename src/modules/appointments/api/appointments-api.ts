import apiClient from "@/services/ApiClient";
import type {
  CreatePropertyInquiryRequest,
  GetAppointmentsParams,
  PaginatedAppointmentsResponse,
  PropertyInquiryResponse,
} from "../types/appointment.types";

export function getAppointments(params?: GetAppointmentsParams) {
  return apiClient.get<PaginatedAppointmentsResponse>(
    "/api/appointments",
    params as Record<string, unknown> | undefined
  );
}

export function createPropertyInquiry(payload: CreatePropertyInquiryRequest) {
  return apiClient.post<PropertyInquiryResponse>(
    "/api/PropertyInquiries",
    payload
  );
}
