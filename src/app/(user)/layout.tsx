import type { ReactNode } from "react";
import AuthGuard from "@/shared/guards/AuthGuard";
import WebsiteLayout from "@/shared/layouts/PublicLayout";

export default function UserLayout({ children }: { children: ReactNode }) {
  return (
    <WebsiteLayout>
      <AuthGuard mode="protected">{children}</AuthGuard>
    </WebsiteLayout>
  );
}
