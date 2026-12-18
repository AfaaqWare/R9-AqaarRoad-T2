"use client";

import { Suspense, useEffect, type ReactNode } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { LoadingState } from "@/core/ui-states";
import { useAuthStatus } from "@/modules/auth/hooks/useAuthStatus";
import { CALLBACK_URL_PARAM, getSafeCallbackUrl } from "@/modules/auth/utils/callbackUrl";

interface AuthGuardProps {
  mode: "protected" | "guest-only";
  children: ReactNode;
}

function AuthGuardContent({ mode, children }: AuthGuardProps) {
  const status = useAuthStatus();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const shouldRedirectToSignIn = mode === "protected" && status === "unauthenticated";
  const shouldRedirectBack = mode === "guest-only" && status === "authenticated";

  const query = searchParams.toString();
  const requestedPath = query ? `${pathname}?${query}` : pathname;
  const callbackUrl = getSafeCallbackUrl(searchParams.get(CALLBACK_URL_PARAM));

  useEffect(() => {
    if (shouldRedirectToSignIn) {
      router.replace(`/signin?${CALLBACK_URL_PARAM}=${encodeURIComponent(requestedPath)}`);
    } else if (shouldRedirectBack) {
      router.replace(callbackUrl);
    }
  }, [router, shouldRedirectToSignIn, shouldRedirectBack, requestedPath, callbackUrl]);

  if (status === "loading" || shouldRedirectToSignIn || shouldRedirectBack) {
    return <LoadingState />;
  }

  return <>{children}</>;
}

export default function AuthGuard(props: AuthGuardProps) {
  return (
    <Suspense fallback={<LoadingState />}>
      <AuthGuardContent {...props} />
    </Suspense>
  );
}
