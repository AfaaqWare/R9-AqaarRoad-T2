import type { ReactNode } from "react";
import AuthGuard from "@/shared/guards/AuthGuard";
import AuthLayout from "@/shared/layouts/AuthLayout";

export default function AuthRouteLayout({ children }: { children: ReactNode }) {
  return (
    <AuthGuard mode="guest-only">
      <AuthLayout>{children}</AuthLayout>
    </AuthGuard>
  );
}
