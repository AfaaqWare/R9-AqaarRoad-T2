"use client";

import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { Eye, EyeOff } from "@/assets/icons/icons";
import { Input } from "@/shared/components/ui/input";
import FieldLabel from "../../atoms/signin/FieldLabel";
import AuthButton from "../../atoms/signin/AuthButton";
import { useChangePassword } from "@/modules/auth/hooks/useChangePassword";
import { getApiErrorMessage } from "@/shared/utils/getApiErrorMessage";

export default function ChangePasswordForm() {
  const t = useTranslations("auth.changePassword");
  const locale = useLocale();
  const isRTL = locale === "ar";
  const changePassword = useChangePassword();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  function getPasswordStrength(password: string) {
    if (!password) return 0;

    let score = 1;

    const characterTypes = [
      /[a-z]/.test(password),
      /[A-Z]/.test(password),
      /[0-9]/.test(password),
      /[^A-Za-z0-9]/.test(password),
    ].filter(Boolean).length;

    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (password.length >= 16) score++;

    if (characterTypes >= 2) score++;
    if (characterTypes >= 3) score++;
    if (characterTypes === 4) score++;

    if (/(.)\1{2,}/.test(password)) score--;

    if (/(0123|1234|2345|3456|4567|5678|6789|abcd|bcde|cdef|qwer|asdf)/i.test(password)) {
      score--;
    }

    return Math.max(1, Math.min(5, score));
  }

  const strength = getPasswordStrength(newPassword);

  const strengthLevels = [
    {
      color: "bg-(--color-error)",
      textColor: "text-(--color-error)",
      label: t("strengthWeak"),
    },
    {
      color: "bg-(--color-stats-orange)",
      textColor: "text-(--color-stats-orange)",
      label: t("strengthFair"),
    },
    {
      color: "bg-primary",
      textColor: "text-primary",
      label: t("strengthMedium"),
    },
    {
      color: "bg-(--color-stats-green)",
      textColor: "text-(--color-stats-green)",
      label: t("strengthGood"),
    },
    {
      color: "bg-(--color-success)",
      textColor: "text-(--color-success)",
      label: t("strengthStrong"),
    },
  ];

  const currentStrength = strengthLevels[strength - 1];

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error(t("required"));
      return;
    }

    if (newPassword.length < 6) {
      toast.error(t("minLengthError"));
      return;
    }

    if (!/[A-Z]/.test(newPassword)) {
      toast.error(t("uppercase"));
      return;
    }

    if (!/[a-z]/.test(newPassword)) {
      toast.error(t("lowercase"));
      return;
    }

    if (!/[0-9]/.test(newPassword)) {
      toast.error(t("number"));
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error(t("passwordMismatch"));
      return;
    }

    changePassword.mutate(
      {
        currentPassword,
        newPassword,
        confirmNewPassword: confirmPassword,
      },
      {
        onSuccess: response => {
          toast.success(response.message || t("success"));
          setCurrentPassword("");
          setNewPassword("");
          setConfirmPassword("");
        },
        onError: error => {
          toast.error(getApiErrorMessage(error, t("serverError")));
        },
      }
    );
  }

  function renderPasswordField(
    id: string,
    label: string,
    value: string,
    onChange: (value: string) => void,
    visible: boolean,
    toggleVisibility: () => void,
    autoComplete: string
  ) {
    const Icon = visible ? Eye : EyeOff;

    return (
      <div className="w-full">
        <FieldLabel htmlFor={id} className="text-foreground mb-2 block text-sm font-medium">
          {label}
        </FieldLabel>

        <div className="bg-bg-gold flex h-14 w-full items-center rounded-xl border border-(--gold-normal) px-4 transition-all duration-200 focus-within:border-2">
          <Input
            id={id}
            name={id}
            type={visible ? "text" : "password"}
            value={value}
            onChange={event => onChange(event.target.value)}
            autoComplete={autoComplete}
            placeholder={t("passwordPlaceholder")}
            className="text-foreground placeholder:text-muted-foreground h-full min-w-0 flex-1 border-0 bg-transparent px-1 text-sm shadow-none focus-visible:border-0 focus-visible:ring-0"
          />

          <button
            type="button"
            onClick={toggleVisibility}
            aria-label={visible ? t("hidePassword") : t("showPassword")}
            aria-pressed={visible}
            className="focus-ring text-muted-foreground flex size-7 shrink-0 cursor-pointer items-center justify-center"
          >
            <Icon size={20} aria-hidden />
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      dir={isRTL ? "rtl" : "ltr"}
      className="mx-auto mt-7 flex w-full max-w-120 flex-col gap-5"
    >
      <div className="flex flex-col items-center gap-5 text-center">
        <h1 className="text-foreground text-lg leading-7 font-bold whitespace-nowrap">
          {t("title")}
        </h1>

        <p className="text-muted-foreground mt-1 text-xs leading-5 font-normal">{t("subtitle")}</p>
      </div>

      {renderPasswordField(
        "current-password",
        t("currentPassword"),
        currentPassword,
        setCurrentPassword,
        showCurrentPassword,
        () => setShowCurrentPassword(value => !value),
        "current-password"
      )}

      {renderPasswordField(
        "new-password",
        t("newPassword"),
        newPassword,
        setNewPassword,
        showNewPassword,
        () => setShowNewPassword(value => !value),
        "new-password"
      )}

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-foreground font-medium">{t("strength")}</span>

          <span
            aria-live="polite"
            className={`font-medium ${currentStrength?.textColor ?? "text-muted-foreground"}`}
          >
            {strength === 0 ? t("strengthNone") : currentStrength.label}
          </span>
        </div>

        <div
          className={`flex w-full gap-1.5 ${isRTL ? "flex-row-reverse" : "flex-row"}`}
          role="meter"
          aria-label={t("strength")}
          aria-valuemin={0}
          aria-valuemax={5}
          aria-valuenow={strength}
        >
          {Array.from({ length: 5 }, (_, index) => (
            <div
              key={index}
              className={`h-2 flex-1 rounded-full transition-colors duration-300 ${
                index < strength ? currentStrength.color : "bg-border"
              }`}
            />
          ))}
        </div>
      </div>

      {renderPasswordField(
        "confirm-password",
        t("confirmPassword"),
        confirmPassword,
        setConfirmPassword,
        showConfirmPassword,
        () => setShowConfirmPassword(value => !value),
        "new-password"
      )}

      <AuthButton
        type="submit"
        disabled={changePassword.isPending}
        className="bg-secondary! text-secondary-foreground! hover:bg-secondary-hover! h-14! rounded-xl! text-base! font-semibold!"
      >
        {changePassword.isPending ? t("submitting") : t("submit")}
      </AuthButton>

      <Link
        href="/signin"
        className="text-primary mx-auto text-sm font-medium transition-colors hover:underline"
      >
        {t("backToSignIn")}
      </Link>
    </form>
  );
}
