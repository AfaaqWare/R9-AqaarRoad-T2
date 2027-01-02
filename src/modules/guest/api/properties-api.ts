import apiClient from "@/services/ApiClient";
import type {
  PropertiesResponse,
  PropertyDetails,
} from "../types/property.types";

export function getProperties(page = 1) {
  return apiClient.get<PropertiesResponse>(
    "/api/Properties",
    { page, pageSize: 3 },
    { skipAuth: true }
  );
}

export function getPropertyById(id: string) {
  return apiClient.get<PropertyDetails>(
    `/api/Properties/${id}`,
    undefined,
    { skipAuth: true }
  );
}
