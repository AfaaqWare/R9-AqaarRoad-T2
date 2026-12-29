
import apiClient from "@/services/ApiClient";
import {
  ChangePasswordPayload,
  ChangePasswordResponse,
} from "../types/change-password.types";

export function changePassword(payload: ChangePasswordPayload) {
  return apiClient.post<ChangePasswordResponse>(
    "/api/Auth/change-password",
    payload
  );
}
