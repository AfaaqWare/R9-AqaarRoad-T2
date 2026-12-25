import { cityLabel } from "@/modules/properties/utils/constants";
import { PinIcon } from "../atoms/Icons";

export default function PropertyLocation({
  city,
  state,
  locale,
}: {
  city: string;
  state: string;
  locale: "ar" | "en";
}) {
  // The API sometimes repeats the city as state, or sends "Egypt" as state.
  const location = [...new Set([city, state])]
    .filter(v => v && v !== "Egypt")
    .map(v => cityLabel(v, locale))
    .join(locale === "en" ? ", " : "، ");

  return (
    <p className="text-muted-foreground flex items-center gap-1.5 text-sm">
      <PinIcon /> {location}
    </p>
  );
}
