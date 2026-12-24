// `name` must match `propertyType` in the API response.
export const PROPERTY_TYPES = [
  { id: "a1000000-0000-0000-0000-000000000001", name: "Apartment", label: "شقة" },
  { id: "a1000000-0000-0000-0000-000000000002", name: "Villa", label: "فيلا" },
  { id: "a1000000-0000-0000-0000-000000000003", name: "Townhouse", label: "تاون هاوس" },
  { id: "a1000000-0000-0000-0000-000000000004", name: "Twin House", label: "توين هاوس" },
  { id: "a1000000-0000-0000-0000-000000000005", name: "Duplex", label: "دوبلكس" },
  { id: "a1000000-0000-0000-0000-000000000006", name: "Penthouse", label: "بنتهاوس" },
  { id: "a1000000-0000-0000-0000-000000000007", name: "Chalet", label: "شاليه" },
  { id: "a1000000-0000-0000-0000-000000000008", name: "Studio", label: "ستوديو" },
  { id: "a1000000-0000-0000-0000-000000000009", name: "Land", label: "أرض" },
  { id: "a1000000-0000-0000-0000-000000000010", name: "Office", label: "مكتب" },
  { id: "a1000000-0000-0000-0000-000000000011", name: "Shop", label: "محل تجاري" },
  { id: "a1000000-0000-0000-0000-000000000012", name: "House", label: "منزل" },
  { id: "a1000000-0000-0000-0000-000000000013", name: "Commercial", label: "تجاري" },
];

export const CITY_LABELS: Record<string, string> = {
  Cairo: "القاهرة",
  Giza: "الجيزة",
  "Nasr City": "مدينة نصر",
  "New Cairo": "القاهرة الجديدة",
  "Sheikh Zayed": "الشيخ زايد",
  Sahel: "الساحل الشمالي",
  Zamalek: "الزمالك",
  Maadi: "المعادي",
  Riyadh: "الرياض",
};

export const CURRENCY_LABELS: Record<string, string> = { EGP: "ج.م", SAR: "ر.س" };

export const SORT_OPTIONS = [
  { value: "newest", label: "الأحدث" },
  { value: "price-asc", label: "السعر: من الأقل" },
  { value: "price-desc", label: "السعر: من الأعلى" },
  { value: "area-desc", label: "المساحة: الأكبر" },
];

export const PAGE_SIZE = 6;

// Change this if the page lives at another route.
export const BASE_PATH = "/properties";

export const cityLabel = (city: string, locale: "ar" | "en" = "ar") => {
  if (locale === "en") return city;
  return CITY_LABELS[city] ?? city;
};
