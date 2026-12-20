
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Apple,
  Building2,
  Eye,
  EyeOff,
  X,
} from "lucide-react";

import { useLocale, useTranslations } from "next-intl";
import { useForm } from "react-hook-form";

import useRegister from "@/modules/auth/hooks/useRegister";
import type { RegisterRequest } from "@/modules/auth/types/register.types";

type RegisterFormValues = Pick<
  RegisterRequest,
  | "userName"
  | "firstName"
  | "lastName"
  | "nationalId"
  | "email"
  | "phoneNumber"
  | "password"
  | "confirmPassword"
  | "role"
>;

export default function Page() {
  const t = useTranslations("auth.register");
  const locale = useLocale();
  const isArabic = locale === "ar";

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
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

  const password = watch("password") || "";
  const confirmPassword = watch("confirmPassword") || "";

  // Revalidate confirm password when the original password changes
  useEffect(() => {
    if (confirmPassword) {
      trigger("confirmPassword");
    }
  }, [password, confirmPassword, trigger]);

  const strength = [
    password.length >= 8 && password.length <= 12,
    /[a-z]/.test(password) && /[A-Z]/.test(password),
    /[0-9]/.test(password),
    /[^a-zA-Z0-9]/.test(password),
  ].filter(Boolean).length;

  const passwordsMatch =
    confirmPassword.length > 0 &&
    password === confirmPassword;

  const onSubmit = (data: RegisterFormValues) => {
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

  const inputClass =
    "w-full rounded-md bg-field p-3 text-sm outline-none transition focus:ring-2 focus:ring-gold";

  const labelClass = "text-sm font-medium";

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      className="flex min-h-screen items-center justify-center bg-panel px-4 py-8"
    >
      <div className="mx-auto w-full max-w-2xl">

        {/* Header */}
        <header className="mb-6 text-center">
          <h1 className="mb-2 text-2xl font-bold text-blue">
            {t("title")}
          </h1>

          <p className="text-sm leading-6 text-muted-foreground">
            {t("description")}
          </p>
        </header>

        {/* Logo and Close */}
        <div className="mb-6 flex w-full items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2"
            aria-label={t("backHome")}
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue text-white">
              <Building2 size={23} />
            </span>
          </Link>

          <Link
            href="/"
            aria-label={t("backHome")}
            className="flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition hover:bg-field hover:text-blue"
          >
            <X size={24} />
          </Link>
        </div>

        {/* Login / Register */}
        <div className="mb-6 flex rounded-md bg-field p-1">
          <div className="flex-1 rounded-md bg-blue py-2 text-center text-sm font-semibold text-white shadow-sm">
            {t("registerButton")}
          </div>

          <Link
            href="/login"
            className="flex-1 rounded-md py-2 text-center text-sm text-foreground transition hover:bg-white"
          >
            {t("login")}
          </Link>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-4"
        >

          {/* Username */}
          <div className="flex flex-col gap-2">
            <label className={labelClass}>
              {t("username")}
            </label>

            <input
              type="text"
              placeholder={t("usernamePlaceholder")}
              className={inputClass}
              {...register("userName", {
                required: t("usernameRequired"),
                setValueAs: (value: string) => value.trim(),
                minLength: {
                  value: 3,
                  message: t("usernameMinLength"),
                },
                maxLength: {
                  value: 30,
                  message: t("usernameMaxLength"),
                },
                validate: (value) =>
                  value.trim().length > 0 ||
                  t("usernameOnlySpaces"),
              })}
            />

            {errors.userName && (
              <p className="text-xs text-red-500">
                {errors.userName.message}
              </p>
            )}
          </div>

          {/* First Name */}
          <div className="flex flex-col gap-2">
            <label className={labelClass}>
              {t("firstName")}
            </label>

            <input
              type="text"
              placeholder={t("firstNamePlaceholder")}
              className={inputClass}
              {...register("firstName", {
                required: t("firstNameRequired"),
                setValueAs: (value: string) => value.trim(),
                minLength: {
                  value: 2,
                  message: t("nameMinLength"),
                },
              })}
            />

            {errors.firstName && (
              <p className="text-xs text-red-500">
                {errors.firstName.message}
              </p>
            )}
          </div>

          {/* Last Name */}
          <div className="flex flex-col gap-2">
            <label className={labelClass}>
              {t("lastName")}
            </label>

            <input
              type="text"
              placeholder={t("lastNamePlaceholder")}
              className={inputClass}
              {...register("lastName", {
                required: t("lastNameRequired"),
                setValueAs: (value: string) => value.trim(),
                minLength: {
                  value: 2,
                  message: t("nameMinLength"),
                },
              })}
            />

            {errors.lastName && (
              <p className="text-xs text-red-500">
                {errors.lastName.message}
              </p>
            )}
          </div>

          {/* Role */}
          <div className="flex flex-col gap-2">
            <label className={labelClass}>
              {t("role")}
            </label>

            <select
              defaultValue=""
              className={inputClass}
              {...register("role", {
                required: t("roleRequired"),
              })}
            >
              <option value="" disabled>
                {t("rolePlaceholder")}
              </option>

              <option value="buyer">
                {t("buyer")}
              </option>

              <option value="seller">
                {t("seller")}
              </option>
            </select>

            {errors.role && (
              <p className="text-xs text-red-500">
                {errors.role.message}
              </p>
            )}
          </div>

          {/* National ID */}
          <div className="flex flex-col gap-2">
            <label className={labelClass}>
              {t("nationalId")}
            </label>

            <input
              type="text"
              inputMode="numeric"
              maxLength={14}
              placeholder={t("nationalIdPlaceholder")}
              className={inputClass}
              {...register("nationalId", {
                required: t("nationalIdRequired"),
                pattern: {
                  value: /^[0-9]{14}$/,
                  message: t("nationalIdInvalid"),
                },
              })}
            />

            {errors.nationalId && (
              <p className="text-xs text-red-500">
                {errors.nationalId.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div className="flex flex-col gap-2">
            <label className={labelClass}>
              {t("email")}
            </label>

            <input
              type="email"
              placeholder={t("emailPlaceholder")}
              className={inputClass}
              {...register("email", {
                required: t("emailRequired"),
                setValueAs: (value: string) => value.trim().toLowerCase(),
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: t("emailInvalid"),
                },
              })}
            />

            {errors.email && (
              <p className="text-xs text-red-500">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Phone */}
          <div className="flex flex-col gap-2">
            <label className={labelClass}>
              {t("phoneNumber")}
            </label>

            <div className="flex gap-2">
              <input
                type="tel"
                inputMode="numeric"
                placeholder={t("phonePlaceholder")}
                className={inputClass}
                {...register("phoneNumber", {
                  required: t("phoneRequired"),
                  pattern: {
                    value: /^[0-9]{10,11}$/,
                    message: t("phoneInvalid"),
                  },
                })}
              />

              <div className="flex w-16 shrink-0 items-center justify-center rounded-md bg-field text-sm text-muted-foreground">
                +20
              </div>
            </div>

            {errors.phoneNumber && (
              <p className="text-xs text-red-500">
                {errors.phoneNumber.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="flex flex-col gap-2">
            <label className={labelClass}>
              {t("password")}
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder={t("passwordPlaceholder")}
                className={`${inputClass} ${isArabic ? "pl-11" : "pr-11"}`}
                {...register("password", {
                  required: t("passwordRequired"),
                  minLength: {
                    value: 8,
                    message: t("passwordMinLength"),
                  },
                  maxLength: {
                    value: 12,
                    message: t("passwordMaxLength"),
                  },
                  validate: {
                    letters: (value) =>
                      (/[a-z]/.test(value) && /[A-Z]/.test(value)) ||
                      t("passwordLetters"),

                    number: (value) =>
                      /[0-9]/.test(value) ||
                      t("passwordNumber"),

                    symbol: (value) =>
                      /[^a-zA-Z0-9]/.test(value) ||
                      t("passwordSymbol"),
                  },
                })}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className={`absolute top-1/2 -translate-y-1/2 text-muted-foreground ${
                  isArabic ? "left-3" : "right-3"
                }`}
                aria-label={
                  showPassword
                    ? t("hidePassword")
                    : t("showPassword")
                }
              >
                {showPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>
            </div>

            {/* Password strength */}
            <div className="flex gap-1">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className={`h-1 flex-1 rounded-full transition-colors ${
                    strength >= item
                      ? strength <= 1
                        ? "bg-red-500"
                        : strength <= 2
                        ? "bg-yellow-500"
                        : "bg-green-500"
                      : "bg-field"
                  }`}
                />
              ))}
            </div>

            {errors.password && (
              <p className="text-xs text-red-500">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div className="flex flex-col gap-2">
            <label className={labelClass}>
              {t("confirmPassword")}
            </label>

            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder={t("confirmPasswordPlaceholder")}
                className={`${inputClass} ${isArabic ? "pl-11" : "pr-11"}`}
                {...register("confirmPassword", {
                  required: t("confirmPasswordRequired"),
                  validate: (value) =>
                    value === password ||
                    t("passwordMismatch"),
                })}
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                className={`absolute top-1/2 -translate-y-1/2 text-muted-foreground ${
                  isArabic ? "left-3" : "right-3"
                }`}
                aria-label={
                  showConfirmPassword
                    ? t("hideConfirmPassword")
                    : t("showConfirmPassword")
                }
              >
                {showConfirmPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>
            </div>

            {errors.confirmPassword && (
              <p className="text-xs text-red-500">
                {errors.confirmPassword.message}
              </p>
            )}

            {passwordsMatch && (
              <p className="text-xs text-green-600">
                {t("passwordMatch")}
              </p>
            )}
          </div>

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
            disabled={isPending || !passwordsMatch}
            className="w-full rounded-md bg-blue p-3 text-sm font-semibold text-white transition hover:bg-blue-hover disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPending
              ? t("registerLoading")
              : t("registerButton")}
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3">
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
            className="mx-auto flex w-fit cursor-not-allowed items-center justify-center gap-2 rounded-md border border-border bg-white px-6 py-2.5 text-sm opacity-60"
          >
            <svg
              viewBox="0 0 48 48"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path
                fill="#EA4335"
                d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"
                transform="translate(0 4)"
              />
              <path
                fill="#4285F4"
                d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.75 7.18l7.73 6C44.42 38.02 46.98 31.98 46.98 24.55Z"
              />
              <path
                fill="#FBBC05"
                d="M10.53 28.59a14.4 14.4 0 0 0 0 9.18l-7.98 6.19a23.9 23.9 0 0 0 0-21.56l7.98 6.19Z"
              />
              <path
                fill="#34A853"
                d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.14 1.45-4.88 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"
              />
            </svg>

            {t("googleRegister")}
          </button>

          {/* Apple */}
          <button
            type="button"
            disabled
            title={t("appleUnavailable")}
            className="mx-auto flex w-fit cursor-not-allowed items-center justify-center gap-2 rounded-md border border-border bg-white px-6 py-2.5 text-sm opacity-60"
          >
            <Apple size={19} />
            {t("appleRegister")}
          </button>

        </form>

        {/* Login link */}
        <p className="mt-5 text-center text-xs text-muted-foreground">
          {t("alreadyHaveAccount")}

          <Link
            href="/login"
            className="mx-1 font-bold text-blue hover:underline"
          >
            {t("login")}
          </Link>
        </p>

      </div>
    </main>
  );
}
