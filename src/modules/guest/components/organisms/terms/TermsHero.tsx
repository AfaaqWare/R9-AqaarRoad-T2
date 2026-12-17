import Image, { type StaticImageData } from "next/image";
import { useTranslations } from "next-intl";
import { termsHeroImage } from "@/assets/images/images";
import { cn } from "@/lib/utils";

interface TermsHeroProps {
  imageSrc?: string | StaticImageData;
  className?: string;
}

export default function TermsHero({ imageSrc = termsHeroImage, className }: TermsHeroProps) {
  const t = useTranslations("guest.terms.hero");

  return (
    <section
      className={cn(
        "relative isolate flex w-full items-center justify-center overflow-hidden bg-[var(--blue-dark)] md:aspect-[3.7/1]",
        className
      )}
    >
      {imageSrc && (
        <Image src={imageSrc} alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
      )}
      <div aria-hidden className="absolute inset-0 -z-10 bg-black/20" />

      <div className="ds-container flex min-h-[180px] flex-col items-center justify-center py-8 text-center sm:min-h-[220px] sm:py-10 md:min-h-0 md:py-8 lg:py-10">
        <h1 className="text-lg font-bold text-white sm:text-xl md:text-2xl">{t("title")}</h1>
        <p className="mt-2.5 max-w-sm text-xs leading-relaxed font-normal text-white/90 sm:max-w-md sm:text-sm md:text-base">
          {t("subtitle")}
        </p>
      </div>
    </section>
  );
}
