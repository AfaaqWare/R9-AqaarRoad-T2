import { getTranslations } from "next-intl/server";
import { AreaIcon, BathIcon, BedIcon } from "../atoms/Icons";

interface Props { bathrooms: number; bedrooms: number; areaSize: number; locale: "ar" | "en"; }

export default async function PropertyFeatures({ bathrooms, bedrooms, areaSize }: Props) {
  const t = await getTranslations("propertiesPage");
  return <ul className="flex flex-wrap gap-4 text-xs text-muted-foreground">
    {bathrooms > 0 && <li className="flex items-center gap-1.5"><BathIcon />{t("bathrooms", { count: bathrooms })}</li>}
    {bedrooms > 0 && <li className="flex items-center gap-1.5"><BedIcon />{t("bedroomsUnit", { count: bedrooms })}</li>}
    <li className="flex items-center gap-1.5"><AreaIcon />{areaSize} {t("areaUnit")}</li>
  </ul>;
}
