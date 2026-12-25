import { getTranslations } from "next-intl/server";
import { CURRENCY_LABELS } from "@/modules/properties/utils/constants";

interface Props {
  price: number;
  currency: string;
  rentPeriod: string | null;
  className?: string;
  locale: "ar" | "en";
}
const PERIOD_KEY: Record<string, string> = {
  Monthly: "monthly",
  Yearly: "yearly",
  Daily: "daily",
  Weekly: "weekly",
};

export default async function PriceTag({
  price,
  currency,
  rentPeriod,
  className = "",
  locale,
}: Props) {
  const t = await getTranslations("propertiesPage");
  return (
    <p
      className={`border-border bg-background text-foreground rounded-xl border px-3 py-1.5 text-sm font-bold shadow-sm ${className}`}
    >
      {price.toLocaleString("en-US")}{" "}
      {locale === "en" ? currency : (CURRENCY_LABELS[currency] ?? currency)}
      {rentPeriod && ` / ${PERIOD_KEY[rentPeriod] ? t(PERIOD_KEY[rentPeriod]) : rentPeriod}`}
    </p>
  );
}
