"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import type { UseFormRegister } from "react-hook-form";

import FormField from "./FormField";
import type { RegisterFormValues } from "@/modules/auth/types/register-form.types";

type Props = {
  register: UseFormRegister<RegisterFormValues>;
  password: string;
  error?: string;
};

export default function ConfirmPasswordField({
  register,
  password,
  error,
}: Props) {
  const t = useTranslations("auth.register");
  const locale = useLocale();
  const isArabic = locale === "ar";

  const [showPassword, setShowPassword] = useState(false);

  const inputClass =
    "w-full rounded-md bg-field p-3 text-sm outline-none transition focus:ring-2 focus:ring-gold";

  return (
    <FormField
  id="confirmPassword"
  label={t("confirmPassword")}
  error={error}
>
      <div className="relative w-full">
        <input
          type={showPassword ? "text" : "password"}
          placeholder={t("confirmPasswordPlaceholder")}
          className={`${inputClass} ${
            isArabic ? "pl-11" : "pr-11"
          }`}
          {...register("confirmPassword", {
            required: t("confirmPasswordRequired"),
            validate: (value) =>
              value === password || t("passwordMismatch"),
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
              ? t("hideConfirmPassword")
              : t("showConfirmPassword")
          }
        >
          {showPassword ? (
            <EyeOff size={19} />
          ) : (
            <Eye size={19} />
          )}
        </button>
      </div>
    </FormField>
  );
}