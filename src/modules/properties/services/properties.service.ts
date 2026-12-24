
import { cookies } from "next/headers";
import apiClient from "@/services/ApiClient";
import { ENV } from "@/config/env";
import type { PropertiesResponse, Property } from "../types/PropertyTypes";

/**
 * Loads every page from the API.
 * Fetches all properties on the server and removes duplicates by ID.
 */
export async function getProperties(): Promise<Property[]> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ENV.ACCESS_TOKEN_KEY)?.value;

  const byId = new Map<string, Property>();

  let page = 1;
  let totalPages = 1;

  do {
    const data = await apiClient.get<PropertiesResponse>(
      "/api/Properties",
      { page, pageSize: 50 },
      {
        headers: token
          ? { Authorization: `Bearer ${token}` }
          : undefined,
      }
    );

    data.items.forEach((item) => {
      byId.set(item.id, item);
    });

    totalPages = data.totalPages;
    page++;
  } while (page <= totalPages);

  return [...byId.values()];
}
