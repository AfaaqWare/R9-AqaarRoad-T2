
import { getTranslations } from "next-intl/server";
import { PROPERTY_TYPES } from "@/lib/constants";
import type { Property } from "../../types/PropertyTypes";
import { Badge } from "@/shared/components/ui/badge";
import PriceTag from "../molecules/PriceTag";
import PropertyFeatures from "../molecules/PropertyFeatures";
import PropertyImage from "../molecules/PropertyImage";
import PropertyLocation from "../molecules/PropertyLocation";

export default async function PropertyCard({ property: p, priority, locale }: { property: Property; priority?: boolean; locale: "ar" | "en" }) {
  const t = await getTranslations("propertiesPage");
  const propertyType = PROPERTY_TYPES.find((t) => t.name === p.propertyType);
  const type = locale === "en" ? (propertyType?.name ?? p.propertyType) : (propertyType?.label ?? p.propertyType);

  return (
    <article className="group overflow-hidden rounded-2xl border border-border bg-card text-card-foreground transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[3/2] bg-muted">
        <PropertyImage src={p.primaryImage} alt={p.title} priority={priority} />
        <Badge className="absolute end-3 top-3">{type} {p.purpose === "Rent" ? t("forRent") : t("forSale")}</Badge>
        <PriceTag price={p.price} currency={p.currency} rentPeriod={p.rentPeriod} className="absolute bottom-3 start-3" locale={locale} />
      </div>

      <div className="space-y-3 p-4">
        <h2 dir="auto" className="truncate text-lg font-bold text-foreground">{p.title}</h2>
        <PropertyLocation city={p.city} state={p.state} locale={locale} />
        <PropertyFeatures bathrooms={p.bathroomsCount} bedrooms={p.bedroomsCount}
          areaSize={p.areaSize} locale={locale} />
      </div>
    </article>
  );
}
