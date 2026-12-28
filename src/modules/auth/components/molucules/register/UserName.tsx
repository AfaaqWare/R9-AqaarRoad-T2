"use client";

import { useTranslations } from "next-intl";
import type { UseFormRegister } from "react-hook-form";

import type { RegisterFormValues } from "@/modules/auth/types/register-form.types";
import FormField from "./FormField";

type Props = {
  register: UseFormRegister<RegisterFormValues>;
  error?: string;
};

export default function UserName({ register, error }: Props) {
  const t = useTranslations("auth.register");

  return (
    <FormField
      id="userName"
      label={t("username")}
      error={error}
    >
      <input
        id="userName"
        type="text"
        placeholder={t("usernamePlaceholder")}
        className="w-full rounded-md bg-field p-3 text-sm outline-none transition focus:ring-2 focus:ring-gold"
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
  );
}
