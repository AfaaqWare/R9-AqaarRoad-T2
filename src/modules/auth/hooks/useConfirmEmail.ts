"use client";

import { useApiMutation } from "@/shared/hooks/useApiMutation";
import {
  EmailconfirmationError,
  EmailconfirmationPayload,
  EmailconfirmationResponse,
  ResendemailconfirmationPayload,
  ResendemailconfirmationResponse,
} from "../types/email-confirmation.types";
import { emailConfirmation, resendemailConfirmation } from "../api/email-confirmation";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { TokenService } from "@/services/tokenService";
import { useEffect, useState } from "react";
import { OtpFormValues } from "../types/otptypes";
import { AxiosError } from "axios";
import { useLocale, useTranslations } from "next-intl";

export function useConfirmEmail() {
  const router = useRouter();
  const t = useTranslations("auth.register.otp");
  const local = useLocale();
  const email = TokenService.getResetEmail();

  useEffect(() => {
    if (!email) {
      router.replace("/register");
    }
  }, [email, router]);

  const confirmEmail = useApiMutation<EmailconfirmationPayload, EmailconfirmationResponse>({
    mutationFn: payload => emailConfirmation(payload),
    options: {
      onSuccess: res => {
        const msg = local === "ar" ? t("confirmSuccess") : res.message || t("confirmSuccess");
        toast.success(msg);
        router.push("/signin");
      },
      onError: error => {
        const axiosError = error as AxiosError<EmailconfirmationError>;
        const backendMsg = axiosError?.response?.data.detail;

        const msg = local === "ar" ? t("invalidCodeError") : backendMsg || t("invalidCodeError");

        toast.error(msg, { position: "top-center" });
      },
    },
  });

  const resendEmail = useApiMutation<
    ResendemailconfirmationPayload,
    ResendemailconfirmationResponse
  >({
    mutationFn: payload => resendemailConfirmation(payload),
    options: {
      onSuccess: res => {
        const msg = local === "ar" ? t("resendSuccess") : res.message || t("resendSuccess");
        toast.success(msg, { position: "top-center" });
      },
      onError: () => {
        const msg = local === "ar" ? t("resendError") : t("resendError");
        toast.error(msg, { position: "top-center" });
      },
    },
  });

  const handleConfirmSubmit = (data: OtpFormValues) => {
    if (!email) return;
    confirmEmail.mutate({ email, token: data.token });
  };

  const handleResend = async () => {
    if (!email) return;
    await resendEmail.mutateAsync({ email });
  };

  return {
    isReady: Boolean(email),
    handleConfirmSubmit,
    handleResend,
    isConfirming: confirmEmail.isPending,
    isResending: resendEmail.isPending,
  };
}
