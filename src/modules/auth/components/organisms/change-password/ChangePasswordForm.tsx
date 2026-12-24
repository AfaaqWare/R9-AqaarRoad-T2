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
import { cn } from "@/lib/utils";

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

  const passwordRules = {
    minLength: newPassword.length >= 6,
    uppercase: /[A-Z]/.test(newPassword),
    lowercase: /[a-z]/.test(newPassword),
    number: /[0-9]/.test(newPassword),
  };

  const strength = newPassword ? Object.values(passwordRules).filter(Boolean).length : 0;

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

    if (!passwordRules.minLength) {
      toast.error(t("minLengthError"));
      return;
    }

    if (!passwordRules.uppercase) {
      toast.error(t("uppercase"));
      return;
    }

    if (!passwordRules.lowercase) {
      toast.error(t("lowercase"));
      return;
    }

    if (!passwordRules.number) {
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

      <div className="flex flex-col gap-3">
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
          aria-valuemax={4}
          aria-valuenow={strength}
        >
          {Array.from({ length: 4 }, (_, index) => (
            <div
              key={index}
              className={cn(
                "h-2 flex-1 rounded-full transition-all duration-300 ease-in-out",
                index < strength ? currentStrength.color : "bg-border"
              )}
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
