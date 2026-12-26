"use client";

import { useFavProperty } from "@/modules/guest/hooks/useFavProperty";
import { HeartButtonProps } from "@/modules/guest/types/specialPropertyTypes";
import { TokenService } from "@/services/tokenService";
import { Heart } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export default function HeartButton({ isFavorited, propertyId }: HeartButtonProps) {
  const t = useTranslations("guest.home.favorite-message");
  const [active, setActive] = useState<boolean>(Boolean(isFavorited));
  const router = useRouter();
  const token = TokenService.getToken();
  const { mutate, isPending } = useFavProperty({
    onMutateCallback: () => setActive(prev => !prev),
    onErrorCallback: () => setActive(prev => !prev),
  });

  function handlebutton(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    e.stopPropagation();
    if (!token) {
      toast.error(t("favauthorized"), { position: "top-center" });
      router.push("/signin");
      return;
    }
    if (isPending) return;
    mutate({ propertyId, isFavorited: active });
  }
  return (
    <>
      <button
        type="button"
        onClick={handlebutton}
        disabled={isPending}
        className="ds-bg-heart absolute top-2.5 right-2 z-10 cursor-pointer rounded-[12px] p-2.5"
      >
        <Heart
          className={`transition-color h-5 w-5 ${active ? "fill-red-500 text-red-500" : "text-gray-700 hover:text-red-500"}`}
        />
      </button>
    </>
  );
}
