import Image, { type StaticImageData } from "next/image";
import { getTranslations } from "next-intl/server";
import { appointmentHero } from "@/assets/images/images";
import { cn } from "@/lib/utils";

interface AppointmentHeroProps {
  imageSrc?: string | StaticImageData;
  className?: string;
}

export default async function AppointmentHero({
  imageSrc = appointmentHero,
  className,
}: AppointmentHeroProps) {
  const t = await getTranslations("appointments.hero");

  return (
    <section
      className={cn(
        "relative isolate w-full overflow-hidden bg-[var(--blue-light)]",
        className
      )}
    >
      <Image
        src={imageSrc}
        alt={t("imageAlt")}
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 ltr:bg-linear-to-r rtl:bg-linear-to-l from-white/55 via-white/25 to-transparent"
      />

      <div className="ds-container flex min-h-[260px] items-center py-14 sm:min-h-[320px] sm:py-20 md:min-h-[360px]">
        <div className="max-w-xl text-center">
          <h1 className="text-2xl leading-snug font-extrabold text-[var(--blue-dark)] sm:text-3xl lg:text-4xl">
            {t("title")}
          </h1>
          <p className="mt-4 text-sm leading-relaxed font-medium text-[var(--blue-dark)]/90 sm:text-base lg:text-lg">
            {t("subtitle")}
          </p>
        </div>
      </div>
    </section>
  );
}
