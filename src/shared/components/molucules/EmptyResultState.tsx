import { noResultSearch } from "@/assets/images/images";
import { useTranslations } from "next-intl";
import Image from "next/image";

export default function EmptyResultState() {
  const t = useTranslations("guest.home.empty-state")
  return (
    <>
      <div className="ds-border-alt flex flex-col items-center justify-center gap-y-5 rounded-2xl border-4 border-dashed p-20 text-4xl">
        <Image src={noResultSearch} alt="" />
        <p>{t('message')}</p>
      </div>
    </>
  );
}
