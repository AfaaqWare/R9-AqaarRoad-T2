import { Plus } from "@/assets/icons/icons"
import Link from "next/link";
import { useTranslations } from "next-intl";
import AuthButton from "./AuthButton";

type Props = {
  className?: string;
  onLinkClick?: () => void;
  isAuthenticated: boolean;
};

export default function NavActions({
  className = "",
  onLinkClick,
  isAuthenticated,
}: Props) {
  const t = useTranslations("navbar");

  return (
    <div className={className}>
      <AuthButton
        className="ds-font-medium ds-text-base hover:ds-text-primary-brand"
        loginHref="/signin"
        onClick={onLinkClick}
        isAuthenticated={isAuthenticated}
      />
      <Link
        href="/properties/add"
        onClick={onLinkClick}
        className="ds-bg-primary hover:ds-bg-primary-600 ds-text-panel px-5 py-2 ds-rounded-md flex gap-2 items-center justify-center ds-transition"
      >
        <Plus className="w-4 h-4" />
        <span>{t("addProperty")}</span>
      </Link>
    </div>
  );
}
