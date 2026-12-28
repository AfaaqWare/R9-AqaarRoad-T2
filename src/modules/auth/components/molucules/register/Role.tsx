"use client";

import { useTranslations } from "next-intl";
import type { UseFormRegister } from "react-hook-form";
import type { RegisterFormValues } from "@/modules/auth/types/register-form.types";
import FormField from "./FormField";

type Props = {
  register: UseFormRegister<RegisterFormValues>;
  error?: string;
};

export default function Role({ register, error }: Props) {
  const t = useTranslations("auth.register");

  return (
    <FormField id="role" label={t("role")} error={error}>
      <select
        id="role"
        defaultValue=""
        className="w-full rounded-md bg-field p-3 text-sm outline-none transition focus:ring-2 focus:ring-gold"
        {...register("role", {
          required: t("roleRequired"),
        })}
      >
        <option value="" disabled>
          {t("rolePlaceholder")}
        </option>

        <option value="buyer">{t("buyer")}</option>

        <option value="seller">{t("seller")}</option>
      </select>
    </FormField>
  );
}