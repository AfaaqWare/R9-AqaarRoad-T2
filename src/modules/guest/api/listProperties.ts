import apiClient from "@/services/ApiClient";
import { Properties, PropertiesResponse } from "../types/specialPropertyTypes";

export function listProperties() {
  return apiClient.get<Properties>("/api/Properties" , {PageSize: 10});
}
