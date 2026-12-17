import { path1, path2, path3 } from "@/assets/images/images";
import { PathItemTypes } from "../types/pathCardTypes";
import { useTranslations } from "next-intl";

export default function usePathData(): PathItemTypes[] {
  const t = useTranslations("guest.home.user-path.path-card");

  return [
    {
      id: 1,
      title: t("card1.title"),
      description: t("card1.description"),
      icon: path1,
    },
    {
      id: 2,
      title: t("card2.title"),
      description: t("card2.description"),
      icon: path2,
    },
    {
      id: 3,
      title: t("card3.title"),
      description: t("card3.description"),
      icon: path3,
    },
  ];
}
