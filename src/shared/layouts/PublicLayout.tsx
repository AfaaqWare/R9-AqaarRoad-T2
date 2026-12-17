import type { ReactNode } from "react";
import { cookies } from "next/headers";
import { getLocale } from "next-intl/server";
import { ENV } from "@/config/env";
import Footer from "@/shared/components/organisms/Footer";
import Navbar from "@/shared/components/organisms/Navbar";
import { DirectionProvider } from "@/shared/components/ui/direction";

export default async function WebsiteLayout({ children }: { children: ReactNode }) {
  const cookieStore = await cookies();
  const locale = await getLocale();
  const direction = locale === "ar" ? "rtl" : "ltr";
  const isAuthenticated = Boolean(cookieStore.get(ENV.ACCESS_TOKEN_KEY)?.value);

  return (
    <>
      <Navbar isAuthenticated={isAuthenticated} />
      <DirectionProvider direction={direction}>
        <main className="flex-1">{children}</main>
      </DirectionProvider>
      <Footer />
    </>
  );
}
