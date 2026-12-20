import apiClient from "@/services/ApiClient";

export interface LogoutPayload {
  refreshToken: string;
}

export function logout(payload: LogoutPayload) {
  return apiClient.post<void>("/api/Auth/logout", payload);
}
