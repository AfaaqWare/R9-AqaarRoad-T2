"use client";

import { useSession, signOut } from "next-auth/react";
import { useTranslations } from "next-intl";
import Link from "next/link";

type Props = {
  className?: string;
  loginHref?: string;
  onClick?: () => void; // e.g. close the mobile menu
};

export default function AuthButton({
  className = "",
  loginHref = "/signin",
  onClick,
}: Props) {
  const { status } = useSession();
  const t = useTranslations("navbar");

  if (status === "authenticated") {
    return (
      <button
        type="button"
        className="text-base font-medium hover:text-red-500"
        onClick={() => {
          onClick?.();
          signOut({ callbackUrl: "/" });
        }}
      >
        {t("logout")}
      </button>
    );
  }

  // unauthenticated or still loading: stays exactly as it was
  return (
    <Link href={loginHref} className={className} onClick={onClick}>
      {t("login")}
    </Link>
  );
}