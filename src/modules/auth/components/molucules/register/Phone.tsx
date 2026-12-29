
"use client";

import { useTranslations } from "next-intl";
import type { UseFormRegister } from "react-hook-form";

import type { RegisterFormValues } from "@/modules/auth/types/register-form.types";
import FormField from "./FormField";

type Props = {
  register: UseFormRegister<RegisterFormValues>;
  error?: string;
};

export default function Phone({
  register,
  error,
}: Props) {
  const t = useTranslations("auth.register");

  const inputClass =
    "w-full rounded-md bg-field p-3 text-sm outline-none transition focus:ring-2 focus:ring-gold";

  return (
    <FormField
      id="phoneNumber"
      label={t("phoneNumber")}
      error={error}
    >
      <div className="flex w-full gap-2">
        <input
          id="phoneNumber"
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
  );
}
