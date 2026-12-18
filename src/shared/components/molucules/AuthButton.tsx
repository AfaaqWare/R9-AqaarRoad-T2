"use client";

import { UserRound } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";

type Props = {
  className?: string;
  loginHref?: string;
  onClick?: () => void; // e.g. close the mobile menu
  isAuthenticated: boolean;
};

export default function AuthButton({
  className = "",
  loginHref = "/signin",
  onClick,
  isAuthenticated,
}: Props) {
  const t = useTranslations("navbar");

  if (isAuthenticated) {
    return (
      <Link
        href="/profile"
        aria-label={t("profile")}
        title={t("profile")}
        className="inline-flex items-center justify-center text-[#B9A666] transition-colors hover:text-[#9b8748]"
        onClick={onClick}
      >
        <UserRound size={22} aria-hidden="true" />
      </Link>
    );
  }

  // unauthenticated or still loading: stays exactly as it was
  return (
    <Link href={loginHref} className={className} onClick={onClick}>
      {t("login")}
    </Link>
  );
}
