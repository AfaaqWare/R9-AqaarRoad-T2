import type { Property } from "../types/property-types";
import { BASE_PATH, PAGE_SIZE, PROPERTY_TYPES, SORT_OPTIONS } from "./constants";

export type SearchParams = Record<string, string | string[] | undefined>;

export interface Filters {
  city: string;
  purpose: string;
  type: string; // property type id
  bedrooms: string; // minimum
  currency: string;
  minPrice: string;
  maxPrice: string;
  sort: string;
  page: number;
}

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
const positive = (v: string) => (v !== "" && Number(v) >= 0 && Number.isFinite(Number(v)) ? v : "");

export function parseFilters(sp: SearchParams): Filters {
  const currency = one(sp.currency);
  const minPrice = currency ? positive(one(sp.minPrice)) : "";
  const maxPrice = currency ? positive(one(sp.maxPrice)) : "";
  const sort = one(sp.sort);

  return {
    city: one(sp.city),
    purpose: one(sp.purpose),
    type: PROPERTY_TYPES.some(item => item.id === one(sp.type)) ? one(sp.type) : "",
    bedrooms: positive(one(sp.bedrooms)),
    // A price range only makes sense in one currency.
    currency,
    minPrice,
    maxPrice,
    sort: SORT_OPTIONS.some(o => o.value === sort) ? sort : "newest",
    page: Math.max(1, Math.floor(Number(one(sp.page))) || 1),
  };
}

/** The page URL for a set of filters. */
export function toHref(filters: Filters): string {
  const query = toQuery(filters);
  return query ? `${BASE_PATH}?${query}` : BASE_PATH;
}

/** Builds the URL query, leaving out empty and default values. */
export function toQuery(filters: Filters): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(filters)) {
    if (!value || (key === "sort" && value === "newest") || (key === "page" && value === 1))
      continue;
    params.set(key, String(value));
  }
  return params.toString();
}

export function applyFilters(items: Property[], f: Filters) {
  const typeName = PROPERTY_TYPES.find(t => t.id === f.type)?.name;

  const filtered = items.filter(
    p =>
      // "Cairo" matches both city=Cairo and state=Cairo (e.g. Maadi).
      (!f.city || p.city === f.city || p.state === f.city) &&
      (!f.purpose || p.purpose === f.purpose) &&
      (!f.type || p.propertyType === typeName) &&
      (!f.bedrooms || (p.bedroomsCount !== null && p.bedroomsCount >= Number(f.bedrooms))) &&
      (!f.currency || p.currency === f.currency) &&
      (!f.minPrice || !f.currency || p.price >= Number(f.minPrice)) &&
      (!f.maxPrice || !f.currency || p.price <= Number(f.maxPrice))
  );

  filtered.sort((a, b) => {
    // Group by currency so EGP and SAR amounts are never compared.
    const byCurrency = a.currency.localeCompare(b.currency);
    if (f.sort === "price-asc") return byCurrency || a.price - b.price;
    if (f.sort === "price-desc") return byCurrency || b.price - a.price;
    if (f.sort === "area-desc") return b.areaSize - a.areaSize;
    const publishedAt = (date: string | null) => {
      if (!date) return null;
      const timestamp = Date.parse(date);
      return Number.isFinite(timestamp) ? timestamp : null;
    };
    const dateA = publishedAt(a.publishedAtUtc);
    const dateB = publishedAt(b.publishedAtUtc);
    if (dateA === null) return dateB === null ? 0 : 1;
    if (dateB === null) return -1;
    return dateB - dateA;
  });

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(f.page, totalPages);

  return {
    items: filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    total,
    totalPages,
    page,
  };
}
