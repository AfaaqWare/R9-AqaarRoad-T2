"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useLocale } from "next-intl";
import NavLogo from "../atoms/NavLogo";
import NavLinks from "../molucules/NavLinks";
import NavActions from "../molucules/NavActions";
import MobileMenu from "../molucules/MobileMenu";
import LocaleSwitcher from "../molucules/LocaleSwitcher";

export default function Navbar({ isAuthenticated }: { isAuthenticated: boolean }) {
  const [isOpen, setIsOpen] = useState(false);
  const locale = useLocale();

  return (
    <nav
      dir={locale === "ar" ? "rtl" : "ltr"}
      className="bg-[#F8F6F0] sticky top-0 z-50 w-full px-4 md:px-12 py-3"
    >
      <div className="navbar-contain flex justify-between items-center gap-3">

        <NavLogo />

        {/* Desktop Links */}
        <NavLinks className="hidden lg:flex gap-10 items-center" />

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-5">
          <NavActions className="flex gap-5 items-center" isAuthenticated={isAuthenticated} />
          <LocaleSwitcher />
        </div>

        {/* Mobile Actions */}
        <div className="flex lg:hidden items-center gap-4">
          <LocaleSwitcher />

          <button
            className="text-[#B9A666]"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

      </div>

      {isOpen && (
        <MobileMenu
          onClose={() => setIsOpen(false)}
          isAuthenticated={isAuthenticated}
        />
      )}
    </nav>
  );
}
