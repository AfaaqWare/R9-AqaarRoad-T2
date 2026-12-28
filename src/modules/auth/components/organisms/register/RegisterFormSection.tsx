
"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Apple } from "lucide-react";
import { useTranslations } from "next-intl";
import { useForm, useWatch } from "react-hook-form";

import type { RegisterRequest } from "@/modules/auth/types/register.types";
import type { RegisterFormValues } from "@/modules/auth/types/register-form.types";

import useRegister from "@/modules/auth/hooks/useRegister";

import { GoogleIcon } from "../../atoms/GoogleIcon";
import RegisterForm from "./RegisterForm";

export default function RegisterFormSection() {
  const t = useTranslations("auth.register");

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

  const {
    mutate: registerUser,
    isPending,
    isSuccess,
    isError,
    error,
  } = useRegister();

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

    const payload: RegisterRequest = {
      ...data,
      userName: data.userName.trim(),
      firstName: data.firstName.trim(),
      lastName: data.lastName.trim(),
      email: data.email.trim().toLowerCase(),
      role: data.role,
    };

    registerUser(payload);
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
            <input
              type="checkbox"
              required
              id="terms"
              className="accent-blue"
            />

            <label htmlFor="terms" className="text-xs">
              {t("terms")}
            </label>
          </div>

          {/* API Error */}
          {isError && (
            <p className="rounded-md bg-red-50 p-3 text-center text-sm text-red-600">
              {error instanceof Error
                ? error.message
                : t("registerError")}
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
            className="w-full rounded-xl bg-blue p-4 text-sm font-semibold text-white transition hover:bg-blue-hover disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPending
              ? t("registerLoading")
              : t("registerButton")}
          </button>

          {/* Divider */}
          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-line" />

            <span className="text-xs text-muted-foreground">
              {t("or")}
            </span>

            <div className="h-px flex-1 bg-line" />
          </div>

          {/* Google */}
          <button
            type="button"
            disabled
            title={t("googleUnavailable")}
            className="mx-auto flex w-full max-w-sm cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-border bg-white p-3 text-sm opacity-60"
          >
            <GoogleIcon />
            {t("googleRegister")}
          </button>

          {/* Apple */}
          <button
            type="button"
            disabled
            title={t("appleUnavailable")}
            className="mx-auto mt-3 flex w-full max-w-sm cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-border bg-white p-3 text-sm opacity-60"
          >
            <Apple size={19} />
            {t("appleRegister")}
          </button>

        </form>

        {/* Login Link */}
        <p className="mt-6 pb-8 text-center text-sm text-muted-foreground">
          {t("alreadyHaveAccount")}

          <Link
            href="/signin"
            className="mx-1 font-bold text-blue hover:underline"
          >
            {t("login")}
          </Link>
        </p>

      </div>
    </section>
  );
}
