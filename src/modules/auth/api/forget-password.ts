import apiClient from "@/services/ApiClient";
import { ForgetPasswordPayload ,ForgetPasswordResponse} from "../types/forget-password-types";

export function forgetPassword(payload: ForgetPasswordPayload) {
  return apiClient.post<ForgetPasswordResponse>("/api/Auth/forget-password",  payload);
}