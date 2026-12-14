"use client";

import { useEffect, useState } from "react";

import Link from "@/shared/components/atoms/Link";
import Text from "@/shared/components/atoms/Text";
import { Button } from "@/shared/components/ui/button";
import { useTranslations } from "next-intl";

import type { OtpfooterProps } from "../../types/otptypes";
import { formatTime,RESEND_COOLDOWN_SECONDS, } from "../../utils/otputils";
import { useForgetPassword } from "../../hooks/useForgetPassword";

export default function Otpfooter({ email }: OtpfooterProps) {
  const t = useTranslations("auth.otp");

  const [seconds, setSeconds] = useState(RESEND_COOLDOWN_SECONDS);

  const { mutateAsync, isPending } = useForgetPassword();

  useEffect(() => {
    if (seconds === 0) return;

    const timer = setInterval(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [seconds]);

  const handleResend = async () => {
    console.log("Resend button clicked");
    try {
       console.log("Sending request...");
      await mutateAsync({ email });
       console.log("OTP sent successfully");
      setSeconds(RESEND_COOLDOWN_SECONDS);
    } catch (error) {
      console.error("Failed to resend OTP:", error);
    }
  };

  return (
    <div className="flex flex-col gap-4 sm:gap-5 w-full items-center mt-3">
      <Text size="base" color="blue">
        <span className="ds-text-primary-light">
          {t("resendQuestion")}
        </span>

        {" "}

        {seconds > 0 ? (
          <span className="ds-gold-icon">
            {t("resendCountdown")}
            {formatTime(seconds)}
          </span>
        ) : (
          <button
            type="button"
            onClick={handleResend}
            disabled={isPending}
            className="font-semibold ds-gold-icon cursor-pointer disabled:opacity-50"
          >
            {isPending ? "Sending..." : t("resend")}
          </button>
        )}
      </Text>

      <Button
        type="submit"
        className="w-full text-[20px]"
        variant="secondary"
        size="xl"
      >
        {t("confirm")}
      </Button>

      <Link
        href="/forget-password"
        className="font-semibold text-center text-sm sm:text-base"
      >
        {t("changeContact")}
      </Link>
    </div>
  );
}