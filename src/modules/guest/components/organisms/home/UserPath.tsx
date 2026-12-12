import PathCard from "../../molecules/home/PathCard";
import { useTranslations } from "next-intl";
import usePathData from "@/modules/guest/utils/userPathData";

export default function UserPath() {
  const t = useTranslations("guest.home.user-path");
  const cardData = usePathData();

  return (
    <>
      <div className="mx-4 mb-10 md:mx-8">
        <div className="mb-3">
          <h2 className="text-[32px] font-bold">{t("title")}</h2>
          <p className="text-primary text-[22px]">{t("description")}</p>
        </div>

        <div className="flex flex-wrap gap-4 md:gap-6 lg:flex-nowrap lg:gap-8">
          {cardData.map(item => {
            return <PathCard key={item.id} cardData={item} />;
          })}
        </div>
      </div>
    </>
  );
}
