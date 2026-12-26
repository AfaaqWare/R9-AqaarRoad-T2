import apiClient from "@/services/ApiClient";
import type { PropertiesResponse, Property } from "../types/property-types";
import { unstable_cache } from "next/cache";

/**
 * Loads every page from the API.
 * Fetches all properties on the server and removes duplicates by ID.
 */
export type PropertiesResult = { items: Property[]; error: null } | { items: []; error: string };

const fetchAllProperties = unstable_cache(
  async () => {
    const byId = new Map<string, Property>();

    let page = 1;
    let totalPages = 1;

    do {
      const data = await apiClient.get<PropertiesResponse>("/api/Properties", { page });

      data.items.forEach(item => {
        byId.set(item.id, item);
      });

      totalPages = data.totalPages;
      page++;
    } while (page <= totalPages);

    return [...byId.values()];
  },
  ["properties-listings"],
  { revalidate: 300 }
);

export async function getProperties(): Promise<PropertiesResult> {
  try {
    return { items: await fetchAllProperties(), error: null };
  } catch (error) {
    const failure = error as { response?: { status?: number }; message?: string };
    console.error("Failed to fetch properties", {
      status: failure.response?.status,
      message: failure.message ?? "Unknown API error",
    });
    return { items: [], error: "propertiesPage.results.error" };
  }
}
