import apiClient from "@/services/ApiClient";
import { AddPropertyDetailsPayload, AddPropertyDetailsResponse } from "../types/add-property-details.types";


export  function AddPropertyDetails(payload:AddPropertyDetailsPayload) {
  return apiClient.post<AddPropertyDetailsResponse>("/api/Properties",payload)
}
