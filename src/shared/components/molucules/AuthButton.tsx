"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { Bell, Heart, LogOut, UserRound } from "@/assets/icons/icons";
import { useLogout } from "@/modules/auth/hooks/useLogout";
import { TokenService } from "@/services/tokenService";
import { toast } from "sonner";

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
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const logoutMutation = useLogout();

  useEffect(() => {
    if (!isMenuOpen) return;

    const closeOnOutsideClick = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setIsMenuOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isMenuOpen]);

  if (isAuthenticated) {
    return (
      <div className="relative" ref={menuRef}>
        <button
          type="button"
          aria-label={t("profile")}
          title={t("profile")}
          aria-haspopup="menu"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
          className="inline-flex cursor-pointer items-center justify-center text-primary transition-colors hover:text-gold-normal-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-focus"
        >
          <UserRound size={22} className="cursor-pointer" aria-hidden="true" />
        </button>
        <div
          role="menu"
          aria-hidden={!isMenuOpen}
          className={`absolute end-0 top-full z-50 mt-2 min-w-44 origin-top rounded-md border border-primary-200 bg-card p-1 text-foreground shadow-md transition-[opacity,transform,visibility] ease-out motion-reduce:transition-none ${
            isMenuOpen
              ? "visible translate-y-0 scale-100 opacity-100 duration-200"
              : "invisible pointer-events-none translate-y-1 scale-[0.98] opacity-0 duration-150"
          }`}
        >
          <Link
            href="/profile"
            role="menuitem"
            tabIndex={isMenuOpen ? 0 : -1}
            className="flex cursor-pointer items-center gap-2 rounded-sm px-3 py-2 text-sm transition-colors hover:bg-primary-300 hover:text-gold-dark focus-visible:bg-primary-300 focus-visible:outline-none"
            onClick={() => {
              setIsMenuOpen(false);
              onClick?.();
            }}
          >
            <UserRound size={16} aria-hidden="true" />
            {t("profile")}
          </Link>
          <Link
            href="/favorites"
            role="menuitem"
            tabIndex={isMenuOpen ? 0 : -1}
            className="flex cursor-pointer items-center gap-2 rounded-sm px-3 py-2 text-sm transition-colors hover:bg-primary-300 hover:text-gold-dark focus-visible:bg-primary-300 focus-visible:outline-none"
            onClick={() => {
              setIsMenuOpen(false);
              onClick?.();
            }}
          >
            <Heart size={16} aria-hidden="true" />
            {t("favorites")}
          </Link>
          <Link
            href="/notification"
            role="menuitem"
            tabIndex={isMenuOpen ? 0 : -1}
            className="flex cursor-pointer items-center gap-2 rounded-sm px-3 py-2 text-sm transition-colors hover:bg-primary-300 hover:text-gold-dark focus-visible:bg-primary-300 focus-visible:outline-none"
            onClick={() => {
              setIsMenuOpen(false);
              onClick?.();
            }}
          >
            <Bell size={16} aria-hidden="true" />
            {t("notifications")}
          </Link>
          <button
            type="button"
            role="menuitem"
            tabIndex={isMenuOpen ? 0 : -1}
            className="flex w-full cursor-pointer items-center gap-2 rounded-sm px-3 py-2 text-start text-sm text-destructive transition-colors hover:bg-primary-300 focus-visible:bg-primary-300 focus-visible:outline-none"
            disabled={logoutMutation.isPending}
            onClick={() => {
              logoutMutation.mutate(
                { refreshToken: TokenService.getRefreshToken() ?? "" },
                {
                  onSuccess: () => {
                    setIsMenuOpen(false);
                    onClick?.();
                    toast.success(t("logoutSuccess"));
                    window.setTimeout(() => window.location.reload(), 1200);
                  },
                },
              );
            }}
          >
            <LogOut size={16} aria-hidden="true" />
            {t("logout")}
          </button>
        </div>
      </div>
    );
  }

  // unauthenticated or still loading: stays exactly as it was
  return (
    <Link href={loginHref} className={className} onClick={onClick}>
      {t("login")}
    </Link>
  );
}
