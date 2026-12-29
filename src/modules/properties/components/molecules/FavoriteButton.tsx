"use client";

import { useMemo } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useAuthStatus } from "@/modules/auth/hooks/useAuthStatus";
import { CALLBACK_URL_PARAM } from "@/modules/auth/utils/callbackUrl";
import { useFavorites } from "@/modules/favorite/hooks/useFavorites";
import { useAddFavorite } from "@/modules/favorite/hooks/useAddFavorite";
import { useRemoveFavorite } from "@/modules/favorite/hooks/useRemoveFavorite";

interface Props {
  propertyId: string;
}

export default function FavoriteButton({ propertyId }: Props) {
  const t = useTranslations("propertiesPage");
  const router = useRouter();
  const authStatus = useAuthStatus();
  const { data } = useFavorites({ enabled: authStatus === "authenticated" });
  const favoritePropertyIds = useMemo(
    () => new Set(data?.items.map(favorite => favorite.propertyId) ?? []),
    [data?.items]
  );
  const isFavorited = favoritePropertyIds.has(propertyId);
  const addFavorite = useAddFavorite();
  const removeFavorite = useRemoveFavorite();
  const isPending = addFavorite.isPending || removeFavorite.isPending;

  async function toggleFavorite() {
    if (authStatus === "unauthenticated") {
      const callbackUrl = `${window.location.pathname}${window.location.search}`;
      router.push(`/signin?${CALLBACK_URL_PARAM}=${encodeURIComponent(callbackUrl)}`);
      return;
    }
    if (authStatus !== "authenticated") return;
    if (isPending) return;
    try {
      if (isFavorited) {
        await removeFavorite.mutateAsync(propertyId);
      } else {
        const toastId = toast.loading(t("addFavorite"));
        try {
          await addFavorite.mutateAsync(propertyId);
          toast.success(t("addedToFavorites"), {
            id: toastId,
            duration: 3200,
            style: {
              background: "var(--gold-light)",
              border: "1px solid var(--gold-normal)",
              color: "var(--gold-dark)",
            },
          });
        } catch {
          toast.error(t("favoriteAddError"), { id: toastId });
        }
      }
    } catch {
      // Mutation state exposes the error; preserve the current favorite state.
    }
  }

  return (
    <button
      type="button"
      onClick={toggleFavorite}
      disabled={isPending}
      aria-label={isFavorited ? t("removeFavorite") : t("addFavorite")}
      aria-pressed={isFavorited}
      className="absolute start-3 top-3 inline-flex size-10 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm transition hover:bg-background hover:text-red-500 focus-visible:text-red-500 disabled:opacity-60"
    >
      <svg
        viewBox="0 0 24 24"
        className="size-5"
        fill={isFavorited ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"
        />
      </svg>
    </button>
  );
}
