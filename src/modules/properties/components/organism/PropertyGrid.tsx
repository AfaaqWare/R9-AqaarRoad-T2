import { getTranslations } from "next-intl/server";
import type { Property } from "../../types/PropertyTypes";
import PropertyCard from "./PropertyCard";

export default async function PropertyGrid({ properties, locale, error }: { properties: Property[]; locale: "ar" | "en"; error?: string | null }) {
  const t = await getTranslations("propertiesPage");
  if (error) return <p role="status" className="rounded-2xl border border-dashed border-primary/50 py-16 text-center text-muted-foreground">{t("results.error")}</p>;
  if (properties.length === 0) return <p className="rounded-2xl border border-dashed border-primary/50 py-16 text-center text-muted-foreground">{t("empty")}</p>;
  return <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{properties.map((p, i) => <PropertyCard key={p.id} property={p} priority={i < 3} locale={locale} />)}</div>;
}
