import type { Property } from "../../types/PropertyTypes";
import PropertyCard from "./PropertyCard";

export default function PropertyGrid({ properties, locale }: { properties: Property[]; locale: "ar" | "en" }) {
  if (properties.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-primary/50 py-16 text-center text-muted-foreground">
        {locale === "en" ? "No properties match your search. Try changing the filters." : "لا توجد عقارات مطابقة لبحثك. جرّب تغيير الفلاتر."}
      </p>
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {properties.map((p, i) => <PropertyCard key={p.id} property={p} priority={i < 3} locale={locale} />)}
    </div>
  );
}
