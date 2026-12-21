import type { ReactNode } from "react";
import { getLocale } from "next-intl/server";
import { DirectionProvider } from "@/shared/components/ui/direction";
import AuthLayoutHeader from "./AuthLayoutHeader";

export default async function AuthLayout({ children }: { children: ReactNode }) {
  const locale = await getLocale();
  const direction = locale === "ar" ? "rtl" : "ltr";

  return (
    <DirectionProvider direction={direction}>
      <div className="ds-bg relative min-h-svh">
        <AuthLayoutHeader />
        <main className="mx-auto flex min-h-svh w-full max-w-[880px] flex-col items-center justify-center px-4 py-6 sm:py-8">
          {children}
        </main>
      </div>
    </DirectionProvider>
  );
}
