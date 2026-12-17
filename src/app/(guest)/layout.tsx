import type { ReactNode } from "react";
import WebsiteLayout from "@/shared/layouts/PublicLayout";

export default function GuestLayout({ children }: { children: ReactNode }) {
  return <WebsiteLayout>{children}</WebsiteLayout>;
}
