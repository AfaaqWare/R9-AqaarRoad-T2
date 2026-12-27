"use client";

import { useTranslations } from "next-intl";
import type { UseFormRegister } from "react-hook-form";

import type { RegisterFormValues } from "@/modules/auth/types/register-form.types";
import FormField from "./FormField";

type Props = {
  register: UseFormRegister<RegisterFormValues>;
  error?: string;
};

export default function FirstName({ register, error }: Props) {
  const t = useTranslations("auth.register");

  return (
    <FormField
      id="firstName"
      label={t("firstName")}
      error={error}
    >
      <input
        id="firstName"
        type="text"
        placeholder={t("firstNamePlaceholder")}
        className="w-full rounded-md bg-field p-3 text-sm outline-none transition focus:ring-2 focus:ring-gold"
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
  );
}