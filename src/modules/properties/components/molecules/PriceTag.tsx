import { CURRENCY_LABELS } from "@/lib/constants";


const PERIODS: Record<string, { ar: string; en: string }> = { Monthly: { ar: "شهري", en: "monthly" }, Yearly: { ar: "سنوي", en: "yearly" }, Daily: { ar: "يومي", en: "daily" }, Weekly: { ar: "أسبوعي", en: "weekly" } };

interface Props {
  price: number;
  currency: string;
  rentPeriod: string | null;
  className?: string;
  locale: "ar" | "en";
}

export default function PriceTag({ price, currency, rentPeriod, className = "", locale }: Props) {
  return (
    <p className={`rounded-xl border border-border bg-background px-3 py-1.5 text-sm font-bold text-foreground shadow-sm ${className}`}>
      {price.toLocaleString(locale === "en" ? "en-US" : "ar-EG")} {locale === "en" ? currency : (CURRENCY_LABELS[currency] ?? currency)}
      {rentPeriod && ` / ${PERIODS[rentPeriod]?.[locale] ?? rentPeriod}`}
    </p>
  );
}
