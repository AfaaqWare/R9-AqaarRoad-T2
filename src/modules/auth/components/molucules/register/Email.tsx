"use client";

import { useTranslations } from "next-intl";
import type { UseFormRegister } from "react-hook-form";

import type { RegisterFormValues } from "@/modules/auth/types/register-form.types";
import FormField from "./FormField";

type Props = {
  register: UseFormRegister<RegisterFormValues>;
  error?: string;
};

export default function Email({
  register,
  error,
}: Props) {
  const t = useTranslations("auth.register");

  const inputClass =
    "w-full rounded-md bg-field p-3 text-sm outline-none transition focus:ring-2 focus:ring-gold";

  return (
    <FormField
      id="email"
      label={t("email")}
      error={error}
    >
      <input
        id="email"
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
  );
}
