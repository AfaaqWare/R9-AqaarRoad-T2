import apiClient from "@/services/ApiClient";
import {
  EmailconfirmationPayload,
  EmailconfirmationResponse,
  ResendemailconfirmationPayload,
  ResendemailconfirmationResponse,
} from "../types/email-confirmation.types";

export function emailConfirmation(payload: EmailconfirmationPayload) {
  return apiClient.post<EmailconfirmationResponse>("/api/Auth/confirm-email", payload);
}

export function resendemailConfirmation(payload: ResendemailconfirmationPayload) {
  return apiClient.post<ResendemailconfirmationResponse>("/api/Auth/resend-confirmation", payload);
}
