"use client";

import { useSyncExternalStore } from "react";
import { useSession } from "next-auth/react";
import { TokenService } from "@/services/tokenService";

export type AuthStatus = "loading" | "authenticated" | "unauthenticated";

const emptySubscribe = () => () => {};

export function useAuthStatus(): AuthStatus {
  const { status: sessionStatus } = useSession();
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!isClient || sessionStatus === "loading") {
    return "loading";
  }

  return TokenService.hasToken() || sessionStatus === "authenticated"
    ? "authenticated"
    : "unauthenticated";
}
