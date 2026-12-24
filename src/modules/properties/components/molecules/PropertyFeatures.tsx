import { AreaIcon, BathIcon, BedIcon } from "../atoms/Icons";

interface Props {
  bathrooms: number;
  bedrooms: number;
  areaSize: number;
  areaUnit: string;
  locale: "ar" | "en";
}

export default function PropertyFeatures({ bathrooms, bedrooms, areaSize, areaUnit, locale }: Props) {
  return (
    <ul className="flex flex-wrap gap-4 text-xs text-muted-foreground">
      {bathrooms > 0 && <li className="flex items-center gap-1.5"><BathIcon />{bathrooms} {locale === "en" ? "bathrooms" : "حمام"}</li>}
      {bedrooms > 0 && <li className="flex items-center gap-1.5"><BedIcon />{bedrooms} {locale === "en" ? "bedrooms" : "غرف"}</li>}
      <li className="flex items-center gap-1.5">
        <AreaIcon />{areaSize} {areaUnit === "SquareMeter" ? "م²" : areaUnit}
      </li>
    </ul>
  );
}
