import { cityLabel } from "@/lib/constants";
import { PinIcon } from "../atoms/Icons";

export default function PropertyLocation({ city, state, locale }: { city: string; state: string; locale: "ar" | "en" }) {
  // The API sometimes repeats the city as state, or sends "Egypt" as state.
  const location = [...new Set([city, state])].filter((v) => v && v !== "Egypt").map((v) => cityLabel(v, locale)).join(locale === "en" ? ", " : "، ");

  return (
    <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
      <PinIcon /> {location}
    </p>
  );
}
