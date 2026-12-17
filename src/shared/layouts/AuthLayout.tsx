import type { ReactNode } from "react";
import { getLocale } from "next-intl/server";
import { DirectionProvider } from "@/shared/components/ui/direction";
import AuthLayoutHeader from "./AuthLayoutHeader";

export default async function AuthLayout({ children }: { children: ReactNode }) {
  const locale = await getLocale();
  const direction = locale === "ar" ? "rtl" : "ltr";

  return (
    <DirectionProvider direction={direction}>
      <div className="ds-bg flex min-h-screen flex-col pb-12 sm:pb-16">
        <AuthLayoutHeader />
        <main className="mx-auto w-full max-w-[880px] flex-1 px-4 pt-6 sm:pt-8">
          {children}
        </main>
      </div>
    </DirectionProvider>
  );
}
