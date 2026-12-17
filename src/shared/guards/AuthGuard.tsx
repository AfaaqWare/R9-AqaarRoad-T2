"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { LoadingState } from "@/core/ui-states";
import { useAuthStatus } from "@/modules/auth/hooks/useAuthStatus";

interface AuthGuardProps {
  mode: "protected" | "guest-only";
  children: ReactNode;
}

export default function AuthGuard({ mode, children }: AuthGuardProps) {
  const status = useAuthStatus();
  const router = useRouter();

  const shouldRedirectToSignIn = mode === "protected" && status === "unauthenticated";
  const shouldRedirectToHome = mode === "guest-only" && status === "authenticated";

  useEffect(() => {
    if (shouldRedirectToSignIn) {
      router.replace("/signin");
    } else if (shouldRedirectToHome) {
      router.replace("/");
    }
  }, [router, shouldRedirectToSignIn, shouldRedirectToHome]);

  if (status === "loading" || shouldRedirectToSignIn || shouldRedirectToHome) {
    return <LoadingState />;
  }

  return <>{children}</>;
}
