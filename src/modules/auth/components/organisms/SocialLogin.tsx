"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useLocale, useTranslations } from "next-intl";
import { SocialButton } from "../molucules/SocialButton";
import { GoogleIcon } from "../atoms/GoogleIcon";
import { XIcon } from "../atoms/XIcon";
import { getCallbackUrlFromLocation } from "../../utils/callbackUrl";

const providers = [
  { id: "google", name: "Google", icon: <GoogleIcon /> },
  { id: "twitter", name: "X", icon: <XIcon /> },
];

export const SocialLogin = ({ callbackUrl }: { callbackUrl?: string }) => {
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const t = useTranslations("socialLogin");
  const locale = useLocale();

  const handleSignIn = async (id: string) => {
    setLoadingId(id);
    try {
      await signIn(id, { callbackUrl: callbackUrl ?? getCallbackUrlFromLocation() });
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div
      dir={locale === "ar" ? "rtl" : "ltr"}
      className="mx-auto flex w-full max-w-sm flex-col gap-4"
    >
      {providers.map((p) => (
        <SocialButton
          key={p.id}
          label={t("signUpWith", { provider: p.name })}
          icon={p.icon}
          loading={loadingId === p.id}
          disabled={loadingId !== null}
          onClick={() => handleSignIn(p.id)}
        />
      ))}
    </div>
  );
};