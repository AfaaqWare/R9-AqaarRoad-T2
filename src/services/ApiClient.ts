import type { AxiosRequestConfig } from "axios";
import axiosInstance from "@/services/AxiosConfig";

class ApiClient {
  async get<T>(url: string, params?: Record<string, unknown>, config?: AxiosRequestConfig): Promise<T> {
    const response = await axiosInstance.get<T>(url, { ...config, params });
    return response.data;
  }

  async post<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
    return (await axiosInstance.post<T>(url, data, config)).data;
  }

  async put<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
    return (await axiosInstance.put<T>(url, data, config)).data;
  }

  async patch<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
    return (await axiosInstance.patch<T>(url, data, config)).data;
  }

  async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    return (await axiosInstance.delete<T>(url, config)).data;
  }
}

const apiClient = new ApiClient();
export default apiClient;
