
"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import type {
  UseFormRegister,
  FieldErrors,
} from "react-hook-form";

import type { RegisterFormValues } from "@/modules/auth/types/register-form.types";

import FormField from "../../molucules/register/FormField";

type Props = {
  register: UseFormRegister<RegisterFormValues>;
  errors: FieldErrors<RegisterFormValues>;
  password: string;
};

export default function RegisterForm({
  register,
  errors,
  password,
}: Props) {
  const t = useTranslations("auth.register");
  const locale = useLocale();
  const isArabic = locale === "ar";

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const inputClass =
    "w-full rounded-md bg-field p-3 text-sm outline-none transition focus:ring-2 focus:ring-gold";

  const strength = [
    password.length >= 8 && password.length <= 12,
    /[a-z]/.test(password) && /[A-Z]/.test(password),
    /[0-9]/.test(password),
    /[^a-zA-Z0-9]/.test(password),
  ].filter(Boolean).length;

  const passwordsMatch =
    password.length > 0 &&
    !errors.confirmPassword;

  return (
    <div className="flex w-full flex-col gap-5">

      {/* Username */}
      <FormField
        label={t("username")}
        error={errors.userName?.message as string}
      >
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
      </FormField>

      {/* First Name */}
      <FormField
        label={t("firstName")}
        error={errors.firstName?.message as string}
      >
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
      </FormField>

      {/* Last Name */}
      <FormField
        label={t("lastName")}
        error={errors.lastName?.message as string}
      >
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
      </FormField>

      {/* Role */}
      <FormField
        label={t("role")}
        error={errors.role?.message as string}
      >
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
      </FormField>

      {/* National ID */}
      <FormField
        label={t("nationalId")}
        error={errors.nationalId?.message as string}
      >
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
      </FormField>

      {/* Email */}
      <FormField
        label={t("email")}
        error={errors.email?.message as string}
      >
        <input
          type="email"
          placeholder={t("emailPlaceholder")}
          className={inputClass}
          {...register("email", {
            required: t("emailRequired"),
            setValueAs: (value: string) =>
              value.trim().toLowerCase(),
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: t("emailInvalid"),
            },
          })}
        />
      </FormField>

      {/* Phone */}
      <FormField
        label={t("phoneNumber")}
        error={errors.phoneNumber?.message as string}
      >
        <div className="flex w-full gap-2">
          <input
            type="tel"
            inputMode="numeric"
            placeholder={t("phonePlaceholder")}
            className={`${inputClass} min-w-0 flex-1`}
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
      </FormField>

      {/* Password */}
      <FormField
        label={t("password")}
        error={errors.password?.message as string}
      >
        <div className="relative w-full">
          <input
            type={showPassword ? "text" : "password"}
            placeholder={t("passwordPlaceholder")}
            className={`${inputClass} ${
              isArabic ? "pl-11" : "pr-11"
            }`}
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
                  (/[a-z]/.test(value) &&
                    /[A-Z]/.test(value)) ||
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
            onClick={() => setShowPassword((prev) => !prev)}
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

        {/* Password Strength */}
        <div className="mt-2 flex gap-1">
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
      </FormField>

      {/* Confirm Password */}
      <FormField
        label={t("confirmPassword")}
        error={errors.confirmPassword?.message as string}
      >
        <div className="relative w-full">
          <input
            type={showConfirmPassword ? "text" : "password"}
            placeholder={t("confirmPasswordPlaceholder")}
            className={`${inputClass} ${
              isArabic ? "pl-11" : "pr-11"
            }`}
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
              setShowConfirmPassword((prev) => !prev)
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

        {passwordsMatch && (
          <p className="mt-1 text-xs text-green-600">
            {t("passwordMatch")}
          </p>
        )}
      </FormField>

    </div>
  );
}
