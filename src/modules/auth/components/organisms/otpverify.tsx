"use client";

import { useRef } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import Otpheader from "../molucules/otpheader";
import Otpinfo from "../molucules/otpinfo";
import Otpfooter from "../molucules/otpfooter";
import type { OtpFormValues } from "../../types/otptypes";
import {
  handleTokenChange,
  handleKeyDown,
  handlePaste,
  handleOtpSubmit,
} from "../../utils/otputils";
import { useTranslations } from "next-intl";
import { TokenService } from "@/services/tokenService";

interface OtpVerifyProps {
  translationNamespace?: string;
  showStepper?: boolean;
  backHref?: string;
  onCustomSubmit?: (data: OtpFormValues) => void;
  onCustomResend?: () => Promise<void> | void;
}

export default function OtpVerify({
  translationNamespace = "auth.signIn.otp",
  showStepper = true,
  backHref = "/forget-password",
  onCustomSubmit,
  onCustomResend,
}: OtpVerifyProps) {
  const t = useTranslations("auth.signIn.otp");
  const router = useRouter();

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<OtpFormValues>({
    defaultValues: {
      token: "",
    },
  });

  const token = watch("token") || "";

  const updateToken = (value: string) => {
    handleTokenChange(value, setValue);
  };
  const email = TokenService.getResetEmail();

  return (
    <div className="flex min-h-screen w-full items-center justify-center px-4 py-8 sm:px-6 lg:px-8">
      <form
        onSubmit={handleSubmit(data => {
          if (onCustomSubmit) {
            onCustomSubmit(data);
          } else {
            handleOtpSubmit(data, email, router);
          }
        })}
        className="ds-bg-card ds-radius-xl ds-shadow-card-otp flex w-full max-w-[560px] flex-col items-center gap-5 p-5 sm:gap-6 sm:p-8 md:p-10 lg:p-12"
      >
        <Otpheader translationNamespace={translationNamespace} showStepper={showStepper} />

        <Otpinfo
          translationNamespace={translationNamespace}
          token={token}
          inputRefs={inputRefs}
          onTokenChange={updateToken}
          onKeyDown={(e, index) => handleKeyDown(e, index, token, inputRefs)}
          onPaste={e => handlePaste(e, updateToken, inputRefs)}
        />

        <input
          type="hidden"
          {...register("token", {
            required: t("required"),
            pattern: { value: /^\d{5}$/, message: t("message") },
          })}
        />

        {errors.token && (
          <p className="ds-text-error text-center text-sm">{errors.token.message}</p>
        )}

        <Otpfooter
          translationNamespace={translationNamespace}
          backHref={backHref}
          onCustomResend={onCustomResend}
        />
      </form>
    </div>
  );
}
