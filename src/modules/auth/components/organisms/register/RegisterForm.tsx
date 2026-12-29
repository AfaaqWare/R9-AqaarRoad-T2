
"use client";

import { useTranslations } from "next-intl";

import type {
  UseFormRegister,
  FieldErrors,
} from "react-hook-form";

import type { RegisterFormValues } from "@/modules/auth/types/register-form.types";

import PasswordField from "../../molucules/register/PasswordField";
import ConfirmPasswordField from "../../molucules/register/ConfirmPasswordField";
import Email from "../../molucules/register/Email";
import UserName from "../../molucules/register/UserName";
import FirstName from "../../molucules/register/FirstName";
import LastName from "../../molucules/register/LastName";
import Role from "../../molucules/register/Role";
import NationalIdField from "../../molucules/register/NationalId";
import Phone from "../../molucules/register/Phone";

type Props = {
  register: UseFormRegister<RegisterFormValues>;
  errors: FieldErrors<RegisterFormValues>;
  password: string;
  confirmPassword: string;
};

export default function RegisterForm({
  register,
  errors,
  password,
  confirmPassword,
}: Props) {
  const t = useTranslations("auth.register");

  const passwordsMatch =
    password.length > 0 &&
    confirmPassword.length > 0 &&
    password === confirmPassword &&
    !errors.confirmPassword;

  return (
    <div className="flex w-full flex-col gap-5">

      <UserName
        register={register}
        error={errors.userName?.message as string}
      />

      <FirstName
        register={register}
        error={errors.firstName?.message as string}
      />

      <LastName
        register={register}
        error={errors.lastName?.message as string}
      />

      <Role
        register={register}
        error={errors.role?.message as string}
      />

      <NationalIdField
        register={register}
        error={errors.nationalId?.message as string}
      />

      <Email
        register={register}
        error={errors.email?.message as string}
      />

      <Phone
        register={register}
        error={errors.phoneNumber?.message as string}
      />

      <PasswordField
        register={register}
        value={password}
        error={errors.password?.message as string}
      />

      <ConfirmPasswordField
        register={register}
        password={password}
        error={errors.confirmPassword?.message as string}
      />

      {passwordsMatch && (
        <p className="text-xs text-green-600">
          {t("passwordMatch")}
        </p>
      )}

    </div>
  );
}
