"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Apple } from "lucide-react";
import { useTranslations } from "next-intl";
import { useForm, useWatch } from "react-hook-form";

import type { RegisterRequest, SignupResponse } from "@/modules/auth/types/register.types";
import type { RegisterFormValues } from "@/modules/auth/types/register-form.types";

import useRegister from "@/modules/auth/hooks/useRegister";

import { GoogleIcon } from "../../atoms/GoogleIcon";
import RegisterForm from "./RegisterForm";
import { TokenService } from "@/services/tokenService";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function RegisterFormSection() {
  const t = useTranslations("auth.register");
  const router = useRouter();
  const {
    register,
    handleSubmit,
    control,
    trigger,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    mode: "onChange",
    reValidateMode: "onChange",
  });

  const { mutate: registerUser, isPending, isSuccess, isError, error } = useRegister();

  const password = useWatch({
    control,
    name: "password",
    defaultValue: "",
  });

  const confirmPassword = useWatch({
    control,
    name: "confirmPassword",
    defaultValue: "",
  });

  // Revalidate confirm password when password changes
  useEffect(() => {
    if (confirmPassword) {
      trigger("confirmPassword");
    }
  }, [password, confirmPassword, trigger]);

  const passwordsMatch =
    password.length > 0 &&
    confirmPassword.length > 0 &&
    password === confirmPassword &&
    !errors.confirmPassword;

  const onSubmit = (data: RegisterFormValues) => {
    if (isPending || isSuccess) return;
    const setEmail = data.email.trim().toLowerCase();

    const payload: RegisterRequest = {
      ...data,
      userName: data.userName.trim(),
      firstName: data.firstName.trim(),
      lastName: data.lastName.trim(),
      email: setEmail,
      role: data.role,
    };

    registerUser(payload, {
      onSuccess: res => {
        TokenService.setResetEmail(setEmail);
        toast.success(res?.message);
        router.push("/email-confirmation");
      },
    });
  };

  return (
    <section className="w-full">
      <div className="mx-auto w-full max-w-3xl px-6">
        <form
          id="register-form"
          onSubmit={handleSubmit(onSubmit)}
          className="flex w-full flex-col gap-5"
        >
          {/* Register Inputs */}
          <RegisterForm
            register={register}
            errors={errors}
            password={password}
            confirmPassword={confirmPassword}
          />

          {/* Terms */}
          <div className="flex items-center gap-2">
            <input type="checkbox" required id="terms" className="accent-blue" />

            <label htmlFor="terms" className="text-xs">
              {t("terms")}
            </label>
          </div>

          {/* API Error */}
          {isError && (
            <p className="rounded-md bg-red-50 p-3 text-center text-sm text-red-600">
              {error instanceof Error ? error.message : t("registerError")}
            </p>
          )}

          {/* Success */}
          {isSuccess && (
            <p className="rounded-md bg-green-50 p-3 text-center text-sm text-green-700">
              {t("registerSuccess")}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={isPending || isSuccess || !passwordsMatch}
            className="bg-blue hover:bg-blue-hover w-full rounded-xl p-4 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPending ? t("registerLoading") : t("registerButton")}
          </button>

          {/* Divider */}
          <div className="my-5 flex items-center gap-3">
            <div className="bg-line h-px flex-1" />

            <span className="text-muted-foreground text-xs">{t("or")}</span>

            <div className="bg-line h-px flex-1" />
          </div>

          {/* Google */}
          <button
            type="button"
            disabled
            title={t("googleUnavailable")}
            className="border-border mx-auto flex w-full max-w-sm cursor-not-allowed items-center justify-center gap-2 rounded-xl border bg-white p-3 text-sm opacity-60"
          >
            <GoogleIcon />
            {t("googleRegister")}
          </button>

          {/* Apple */}
          <button
            type="button"
            disabled
            title={t("appleUnavailable")}
            className="border-border mx-auto mt-3 flex w-full max-w-sm cursor-not-allowed items-center justify-center gap-2 rounded-xl border bg-white p-3 text-sm opacity-60"
          >
            <Apple size={19} />
            {t("appleRegister")}
          </button>
        </form>

        {/* Login Link */}
        <p className="text-muted-foreground mt-6 pb-8 text-center text-sm">
          {t("alreadyHaveAccount")}

          <Link href="/signin" className="text-blue mx-1 font-bold hover:underline">
            {t("login")}
          </Link>
        </p>
      </div>
    </section>
  );
}
