import { getLocale, getTranslations } from "next-intl/server";
import locationMap from "@/assets/images/Rectangle 4212.png";
import Image from "next/image";
export default async function ContactUsLocation() {
  const t = await getTranslations("guest.contact.location");
  const locale = await getLocale();

  return (
    <section
      dir={locale === "ar" ? "rtl" : "ltr"}
      className="bg-background px-6 py-32"
    >
      <div className="mx-auto flex w-full max-w-270 flex-col items-stretch md:flex-row">
        <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
          <span aria-hidden="true" className="text-3xl leading-none">
            📍
          </span>
          <div className="space-y-3">
            <h2 className="text-2xl leading-tight font-bold text-blue-dark">
              {t("title")}
            </h2>
            <p className="text-lg leading-snug text-blue-dark">
              {t("country")}
            </p>
          </div>
        </div>

        <Image
          src={locationMap}
          alt={t("mapAlt")}
          className="h-62 w-full shrink-0 object-cover md:w-131.25"
        />
      </div>
    </section>
  );
}
