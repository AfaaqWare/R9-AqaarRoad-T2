"use client";

import { useMemo } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { Controller, useForm } from "react-hook-form";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Textarea } from "@/shared/components/ui/textarea";
import type { BookingFormValues } from "../../types/appointment.types";
import { createBookingSchema } from "../../utils/bookingSchema";
import MeetingMethodSelector from "./MeetingMethodSelector";

interface BookingFormProps {
  onSubmitForm: (values: BookingFormValues) => void;
  initialValues?: Partial<BookingFormValues>;
  isSubmitting?: boolean;
}

const fieldClass =
  "h-11 w-full rounded-xl border border-[var(--gold-normal)]/25 bg-[var(--gold-light-active)]/50 px-4 text-sm text-foreground shadow-none placeholder:text-muted-foreground focus-visible:border-[var(--gold-normal)] focus-visible:ring-2 focus-visible:ring-[var(--gold-normal)]/30";

const labelClass = "block text-start text-sm font-bold ds-text-blue-dark";

export default function BookingForm({
  onSubmitForm,
  initialValues,
  isSubmitting = false,
}: BookingFormProps) {
  const t = useTranslations("appointments.form");

  const schema = useMemo(() => createBookingSchema(t), [t]);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<BookingFormValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      fullName: initialValues?.fullName ?? "",
      phone: initialValues?.phone ?? "",
      email: initialValues?.email ?? "",
      notes: initialValues?.notes ?? "",
      method: initialValues?.method ?? "VideoCall",
    },
  });

  const handleValidSubmit = (values: BookingFormValues) => {
    onSubmitForm(values);
  };

  return (
    <div className="flex flex-col">
      <div className="text-start">
        <h2 className="ds-text-blue-dark text-xl font-bold sm:text-2xl">
          {t("title")}
        </h2>
        <p className="ds-text-blue-dark mt-3 text-base font-bold">
          {t("subtitle")}
        </p>
      </div>

      <form
        noValidate
        onSubmit={handleSubmit(handleValidSubmit)}
        className="mt-5 space-y-5"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="booking-fullName" className={labelClass}>
              {t("fullName")}
            </label>
            <Input
              id="booking-fullName"
              placeholder={t("fullNamePlaceholder")}
              aria-invalid={Boolean(errors.fullName)}
              className={`${fieldClass} text-start placeholder:text-start`}
              {...register("fullName")}
            />
            {errors.fullName?.message && (
              <p
                role="alert"
                className="text-xs font-medium text-[var(--color-error)]"
              >
                {errors.fullName.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="booking-phone" className={labelClass}>
              {t("phone")}
            </label>
            <Input
              id="booking-phone"
              type="tel"
              dir="ltr"
              placeholder={t("phonePlaceholder")}
              aria-invalid={Boolean(errors.phone)}
              className={`${fieldClass} text-left`}
              {...register("phone")}
            />
            {errors.phone?.message && (
              <p
                role="alert"
                className="text-xs font-medium text-[var(--color-error)]"
              >
                {errors.phone.message}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="booking-email" className={labelClass}>
            {t("email")}
          </label>
          <Input
            id="booking-email"
            type="email"
            dir="ltr"
            placeholder={t("emailPlaceholder")}
            aria-invalid={Boolean(errors.email)}
            className={`${fieldClass} text-left`}
            {...register("email")}
          />
          {errors.email?.message && (
            <p
              role="alert"
              className="text-xs font-medium text-[var(--color-error)]"
            >
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label htmlFor="booking-notes" className={labelClass}>
            {t("notes")}
          </label>
          <Textarea
            id="booking-notes"
            placeholder={t("notesPlaceholder")}
            className={`${fieldClass} min-h-32 resize-none py-3 text-start`}
            {...register("notes")}
          />
        </div>

        <Controller
          control={control}
          name="method"
          render={({ field }) => (
            <MeetingMethodSelector
              value={field.value}
              onChange={field.onChange}
              error={errors.method?.message}
            />
          )}
        />

        <div className="pt-2">
          <Button
            type="submit"
            disabled={isSubmitting}
            className="h-12 w-full rounded-xl border-0 bg-[var(--gold-normal)] text-base font-bold text-white shadow-sm hover:bg-[var(--gold-normal-hover)] disabled:opacity-60"
          >
            {isSubmitting ? (
              <span className="inline-flex items-center gap-2">
                <Loader2 className="size-5 animate-spin" aria-hidden="true" />
                {t("submitting")}
              </span>
            ) : (
              t("submit")
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
