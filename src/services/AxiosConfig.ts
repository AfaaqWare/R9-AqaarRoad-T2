import axios, { type AxiosInstance } from "axios";
import { ENV } from "@/config/env";
import { TokenService } from "@/services/tokenService";

const axiosInstance: AxiosInstance = axios.create({
  baseURL: ENV.API_URL,
  timeout: ENV.API_TIMEOUT,
  headers: { Accept: "application/json" },
});

axiosInstance.interceptors.request.use((config) => {
  const token = TokenService.getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;

  if (typeof document !== "undefined") {
    const locale = document.cookie
      .split("; ")
      .find((cookie) => cookie.startsWith("locale="))
      ?.split("=")[1];
    if (locale === "ar" || locale === "en") config.headers["Accept-Language"] = locale;
  }

  return config;
});

export default axiosInstance;
