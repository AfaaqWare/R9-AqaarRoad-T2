
import { cookies } from "next/headers";
import apiClient from "@/services/ApiClient";
import { ENV } from "@/config/env";
import type { PropertiesResponse, Property } from "../types/PropertyTypes";
import { unstable_cache } from "next/cache";

/**
 * Loads every page from the API.
 * Fetches all properties on the server and removes duplicates by ID.
 */
export type PropertiesResult = { items: Property[]; error: null } | { items: []; error: string };

const fetchAllProperties = unstable_cache(
  async (token: string) => {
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
    if (data.items.length < 50) break;
    page++;
  } while (page <= totalPages);

  return [...byId.values()];
  },
  ["properties-listings"],
  { revalidate: 300 }
);

export async function getProperties(): Promise<PropertiesResult> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.ACCESS_TOKEN_KEY)?.value ?? "";
    return { items: await fetchAllProperties(token), error: null };
  } catch (error) {
    console.error("Failed to fetch properties", error);
    return { items: [], error: "propertiesPage.results.error" };
  }
}
