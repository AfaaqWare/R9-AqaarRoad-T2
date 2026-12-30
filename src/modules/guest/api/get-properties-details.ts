import apiClient from "@/services/ApiClient";
import type { PropertiesResponse } from "@/modules/properties/types/property-types";

// const PROJECT_PROPERTY_TYPE_IDS = PROPERTY_TYPES.filter(({ name }) =>
//     ["Land", "Office", "Studio", "Commercial"].includes(name)
// ).map(({ id }) => id);

export async function GetPropertyDetails(city?: string, page = 1, pageSize = 6): Promise<PropertiesResponse> {
    const params = new URLSearchParams();
    // PROJECT_PROPERTY_TYPE_IDS.forEach((id) => params.append("PropertyTypeId", id));
    if (city) params.set("City", city);
    params.set("page", String(page));

    return apiClient.get<PropertiesResponse>(`/api/Properties?PageSize=${pageSize}&${params.toString()}`);
}
