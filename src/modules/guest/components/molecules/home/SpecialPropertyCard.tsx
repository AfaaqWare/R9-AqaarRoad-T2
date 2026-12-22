import {
  bathroom,
  bed,
  mapPin,
  property1,
  propertysize,
  verifyProperty,
} from "@/assets/images/images";
import { Card, CardDescription, CardHeader, CardTitle } from "@/shared/components/ui/card";
import Image from "next/image";
import HeartButton from "../../atoms/home/HeartButton";
import { SpecialPropertyCardProps } from "@/modules/guest/types/specialPropertyTypes";
import { useTranslations } from "next-intl";

export default function SpecialPropertyCard({ property }: SpecialPropertyCardProps) {
  const t = useTranslations("guest.home.list-Properties");
  const {
    areaSize,
    areaUnit,
    bathroomsCount,
    bedroomsCount,
    city,
    price,
    currency,
    primaryImage,
    title,
  } = property;
  return (
    <>
      <div className="flex justify-center">
        <Card className="ds-bg relative w-full max-w-sm pt-0">
          <div className="relative">
            <div className="absolute top-4 left-0 z-10">
              <Image src={verifyProperty} className="rounded-2xl" alt="verifyProperty" />
            </div>
            <p className="ds-border-blue absolute right-2 bottom-2 z-10 rounded-[12px] border-[0.5px] px-4 py-2 ds-bg-card-price">
              {price} {t("price")}
            </p>
            <HeartButton />
            <div className="relative aspect-4/3 w-full overflow-hidden rounded-[14px]">
              <Image
                src={primaryImage ? primaryImage : property1}
                alt={title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
              />
            </div>
          </div>

          <CardHeader>
            <CardTitle className="mb-4">{title}</CardTitle>
            <CardDescription className="mb-4 flex items-center gap-x-2">
              <Image src={mapPin} className="" alt="" />
              {city}
            </CardDescription>
            <div className="flex items-center gap-x-3.5">
              <div className="flex items-center gap-x-1">
                <Image src={bathroom} className="" alt="" />
                <p className="ds-color-property-card">
                  {bathroomsCount} {t("bathroom")}
                </p>
              </div>
              <div className="flex items-center gap-x-1">
                <Image src={bed} className="" alt="" />
                <p className="ds-color-property-card">
                  {bedroomsCount} {t("bedroom")}
                </p>
              </div>
              <div className="flex items-center gap-x-1">
                <Image src={propertysize} className="" alt="" />
                <p className="ds-color-property-card">
                  {areaSize} {t("measure")}
                </p>
              </div>
            </div>
          </CardHeader>
        </Card>
      </div>
    </>
  );
}
