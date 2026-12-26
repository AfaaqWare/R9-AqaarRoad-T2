import { getTranslations } from "next-intl/server";
import { PROPERTY_TYPES } from "../../utils/constants";
import type { Property } from "../../types/property-types";
import { Badge } from "@/shared/components/ui/badge";
import PriceTag from "../molecules/PriceTag";
import PropertyFeatures from "../molecules/PropertyFeatures";
import PropertyImage from "../molecules/PropertyImage";
import PropertyLocation from "../molecules/PropertyLocation";
import FavoriteButton from "../molecules/FavoriteButton";

export default async function PropertyCard({
  property: p,
  priority,
  locale,
}: {
  property: Property;
  priority?: boolean;
  locale: "ar" | "en";
}) {
  const t = await getTranslations("propertiesPage");
  const propertyType = PROPERTY_TYPES.find(t => t.name === p.propertyType);
  const type =
    locale === "en"
      ? (propertyType?.name ?? p.propertyType)
      : (propertyType?.label ?? p.propertyType);

  return (
    <article className="group border-border bg-card text-card-foreground overflow-hidden rounded-2xl border transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="bg-muted relative aspect-[3/2]">
        <PropertyImage src={p.primaryImage} alt={p.title} priority={priority} />
        <Badge className="absolute end-3 top-3">
          {type} {p.purpose === "Rent" ? t("forRent") : t("forSale")}
        </Badge>
        <FavoriteButton propertyId={p.id} initialIsFavorited={p.isFavorited === true} />
        <PriceTag
          price={p.price}
          currency={p.currency}
          rentPeriod={p.rentPeriod}
          className="absolute start-3 bottom-3"
          locale={locale}
        />
      </div>

      <div className="space-y-3 p-4">
        <h2 dir="auto" className="text-md text-foreground truncate font-bold">
          {p.title}
        </h2>
        <PropertyLocation city={p.city} state={p.state} locale={locale} />
        <PropertyFeatures
          bathrooms={p.bathroomsCount}
          bedrooms={p.bedroomsCount}
          areaSize={p.areaSize}
          areaUnit={p.areaUnit}
        />
      </div>
    </article>
  );
}
