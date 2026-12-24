import type { ReactNode } from "react";
import { getLocale } from "next-intl/server";
import { DirectionProvider } from "@/shared/components/ui/direction";
import AuthLayoutHeader from "./AuthLayoutHeader";

export default async function AuthLayout({ children }: { children: ReactNode }) {
  const locale = await getLocale();
  const direction = locale === "ar" ? "rtl" : "ltr";

  return (
    <DirectionProvider direction={direction}>
      <div className="ds-bg flex min-h-svh flex-col">
        <AuthLayoutHeader />
        <main className="mx-auto flex w-full max-w-[880px] flex-1 flex-col items-center justify-center px-4 py-6 sm:py-8">
          {children}
        </main>
      </div>
    </DirectionProvider>
  );
}
