"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import type { UseFormRegister } from "react-hook-form";

import type { RegisterRequest } from "@/modules/auth/types/register.types";
import FormField from "./FormField";

type RegisterFormValues = Pick<
  RegisterRequest,
  "password"
>;

type Props = {
  register: UseFormRegister<RegisterFormValues>;
  value: string;
  error?: string;
};

export default function PasswordField({
  register,
  value,
  error,
}: Props) {
  const t = useTranslations("auth.register");
  const locale = useLocale();
  const isArabic = locale === "ar";

  const [showPassword, setShowPassword] = useState(false);

  const strength = [
    value.length >= 8 && value.length <= 12,
    /[a-z]/.test(value) && /[A-Z]/.test(value),
    /[0-9]/.test(value),
    /[^a-zA-Z0-9]/.test(value),
  ].filter(Boolean).length;

  const inputClass =
    "w-full rounded-md bg-field p-3 text-sm outline-none transition focus:ring-2 focus:ring-gold";

  return (
    <FormField
      label={t("password")}
      error={error}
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
    </FormField>
  );
}
