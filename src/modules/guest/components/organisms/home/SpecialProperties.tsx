import { useTranslations } from "next-intl";
import { CarouselProperty } from "../../molecules/home/CarouselProperty";

export default function SpecialProperties() {
  const t = useTranslations("guest.home.list-Properties");
  return (
    <>
      <div className="px-24 py-16">
        <CarouselProperty
          header={
            <h3 className="ds-color-header-section text-[32px] font-bold">
              {t("title")}
            </h3>
          }
        />
      </div>
    </>
  );
}
