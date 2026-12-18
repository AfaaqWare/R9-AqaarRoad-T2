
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


export default function OtpVerify() {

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
  <div className="min-h-screen w-full flex justify-center items-center px-4 py-8 sm:px-6 lg:px-8">
    <form onSubmit={handleSubmit((data) => handleOtpSubmit(data, email,router))} 
      className="w-full max-w-[560px] ds-bg-card p-5 sm:p-8 md:p-10 lg:p-12 flex flex-col items-center gap-5 sm:gap-6 ds-radius-xl ds-shadow-card-otp"
    >
      <Otpheader />

      <Otpinfo token={token} inputRefs={inputRefs} onTokenChange={updateToken}
          onKeyDown={(e, index) =>  handleKeyDown(e, index, token, inputRefs) }
          onPaste={(e) =>  handlePaste(e, updateToken, inputRefs) }
      />

      <input type="hidden" {...register("token", { required: t("required"),   
          pattern: {  value: /^\d{5}$/, message: t("message"),   }, })}
      />

      {errors.token && (
        <p className="ds-text-error text-sm text-center">
          {errors.token.message}
        </p>
      )}

      <Otpfooter  />
    </form>
  </div>

  );
}
