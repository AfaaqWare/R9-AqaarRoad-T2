import { Plus } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";

type Props = {
  className?: string;
  onLinkClick?: () => void;
};

export default function NavActions({ className = "", onLinkClick }: Props) {
  const t = useTranslations("navbar");

  return (
    <div className={className}>
      <Link href="/signin" onClick={onLinkClick} className="font-medium">
        {t("login")}
      </Link>

      <Link
        href="/properties/add"
        onClick={onLinkClick}
        className="bg-[#B9A666] text-white px-5 py-2 rounded-md flex gap-2 items-center justify-center"
      >
        <Plus className="w-4 h-4" />
        <span>{t("addProperty")}</span>
      </Link>
    </div>
  );
}