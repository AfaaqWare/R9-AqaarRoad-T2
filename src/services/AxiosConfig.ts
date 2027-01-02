import axios, { type AxiosInstance, type AxiosError, type AxiosRequestConfig } from "axios";
import { ENV } from "@/config/env";
import { TokenService } from "@/services/tokenService";
declare module "axios" {
  export interface AxiosRequestConfig {
    skipAuth?: boolean;
  }
}
const axiosInstance: AxiosInstance = axios.create({
  baseURL: ENV.API_URL,
  timeout: ENV.API_TIMEOUT,
  headers: { Accept: "application/json" },
});

axiosInstance.interceptors.request.use((config) => {
  if (!config.skipAuth) {
    const token = TokenService.getToken();
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }

  if (typeof document !== "undefined") {
    const locale = document.cookie
      .split("; ")
      .find((cookie) => cookie.startsWith("locale="))
      ?.split("=")[1];
    if (locale === "ar" || locale === "en") config.headers["Accept-Language"] = locale;
  }

  return config;
});

// Response interceptor to handle token refresh on 401
axiosInstance.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as AxiosRequestConfig & {
      _retry?: boolean;
    };

    // If we got a 401 and haven't retried yet
    if (
      error.response?.status === 401 &&
      !originalRequest?._retry &&
      !originalRequest?.skipAuth
    ) {
      originalRequest._retry = true;

      const refreshToken = TokenService.getRefreshToken();
      if (!refreshToken) {
        // No refresh token, logout and reject
        TokenService.removeToken();
        TokenService.removeRefreshToken();
        return Promise.reject(error);
      }

      try {
        // Refresh the access token using the refresh token endpoint
        const response = await axiosInstance.post<{
          accessToken: string;
          refreshToken?: string;
        }>("/api/auth/refresh-token", {
          refreshToken,
        });

        const { accessToken, refreshToken: newRefreshToken } = response.data;

        // Update tokens in cookie storage
        TokenService.setToken(accessToken);
        if (newRefreshToken) {
          TokenService.setRefreshToken(newRefreshToken);
        }

        // Retry the original request with new access token
        const retryConfig = {
          ...originalRequest,
          headers: {
            ...originalRequest.headers,
            Authorization: `Bearer ${accessToken}`,
          },
        } as AxiosRequestConfig;

        return axiosInstance(retryConfig);
      } catch (refreshError) {
        // Refresh failed (invalid/expired refresh token) - logout user
        TokenService.removeToken();
        TokenService.removeRefreshToken();
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
