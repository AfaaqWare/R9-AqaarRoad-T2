"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { X } from "lucide-react";
import NavLogo from "@/shared/components/atoms/NavLogo";
import LocaleSwitcher from "@/shared/components/molucules/LocaleSwitcher";
import { cn } from "@/lib/utils";

const AUTH_TABS = [
  { href: "/signin", labelKey: "signInTab" },
  { href: "/register", labelKey: "registerTab" },
] as const;

export default function AuthLayoutHeader() {
  const pathname = usePathname();
  const t = useTranslations("auth.layout");
  const hideHeaderSection = pathname.includes("/email-confirmation");

  const isRegister = pathname.startsWith("/register");
  const title = isRegister ? t("registerTitle") : t("signInTitle");
  const subtitle = isRegister ? t("registerSubtitle") : t("signInSubtitle");

  if (hideHeaderSection) return null;

  return (
    <header className="z-10 w-full pt-8 sm:pt-12">
      <div className="mx-auto max-w-2xl px-4 text-center">
        <h1 className="ds-text-blue-dark text-xl font-bold sm:text-2xl">{title}</h1>
        <p className="ds-text-blue-dark mt-2 text-sm sm:text-base">{subtitle}</p>
      </div>

      <div className="ds-container mt-4 flex items-center justify-between">
        <Link href="/" className="inline-flex items-center">
          <NavLogo />
        </Link>
        <div className="flex items-center gap-2">
          <LocaleSwitcher />
          <Link
            href="/"
            aria-label={t("close")}
            className="ds-text-blue-dark inline-flex size-9 items-center justify-center rounded-lg transition-colors hover:bg-[var(--gold-light-active)]"
          >
            <X className="size-5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <nav className="mx-auto mt-6 w-full max-w-[760px] px-4 sm:mt-8">
        <div className="ds-bg-primary-300 ds-shadow-md grid grid-cols-2 rounded-xl p-1.5">
          {AUTH_TABS.map(({ href, labelKey }) => {
            const isActive = pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "rounded-lg py-3 text-center text-sm font-bold transition-colors sm:text-base",
                  isActive
                    ? "bg-[var(--blue-normal)] text-white"
                    : "ds-text-gold-dark hover:bg-[var(--gold-light-hover)]"
                )}
              >
                {t(labelKey)}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
