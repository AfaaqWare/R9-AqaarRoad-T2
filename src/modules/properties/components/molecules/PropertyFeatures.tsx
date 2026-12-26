import { getTranslations } from "next-intl/server";
import { AreaIcon, BathIcon, BedIcon } from "../atoms/Icons";
import type { AreaUnit } from "../../types/property-types";

interface Props {
  bathrooms: number | null;
  bedrooms: number | null;
  areaSize: number;
  areaUnit: AreaUnit;
}

export default async function PropertyFeatures({ bathrooms, bedrooms, areaSize, areaUnit }: Props) {
  const t = await getTranslations("propertiesPage");
  return (
    <ul className="text-muted-foreground flex flex-wrap gap-4 text-xs">
      {bathrooms !== null && bathrooms > 0 && (
        <li className="flex items-center gap-1.5">
          <BathIcon />
          {t("bathrooms", { count: bathrooms })}
        </li>
      )}
      {bedrooms !== null && bedrooms > 0 && (
        <li className="flex items-center gap-1.5">
          <BedIcon />
          {t("bedroomsUnit", { count: bedrooms })}
        </li>
      )}
      <li className="flex items-center gap-1.5">
        <AreaIcon />
        {areaSize} {t(areaUnit === "SquareFoot" ? "areaUnitSquareFoot" : "areaUnitSquareMeter")}
      </li>
    </ul>
  );
}
