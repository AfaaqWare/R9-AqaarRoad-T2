
"use client";

import { useTranslations } from "next-intl";
import type { UseFormRegister } from "react-hook-form";

import type { RegisterFormValues } from "@/modules/auth/types/register-form.types";
import FormField from "./FormField";

type Props = {
  register: UseFormRegister<RegisterFormValues>;
  error?: string;
};

export default function NationalIdField({
  register,
  error,
}: Props) {
  const t = useTranslations("auth.register");

  const inputClass =
    "w-full rounded-md bg-field p-3 text-sm outline-none transition focus:ring-2 focus:ring-gold";

  return (
    <FormField
      id="nationalId"
      label={t("nationalId")}
      error={error}
    >
      <input
        id="nationalId"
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
  );
}
