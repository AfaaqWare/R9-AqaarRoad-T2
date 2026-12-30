"use client";

import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { MEETING_METHODS } from "../../utils/data";
import type { AppointmentMethod } from "../../types/appointment.types";

interface MeetingMethodSelectorProps {
  value: AppointmentMethod;
  onChange: (method: AppointmentMethod) => void;
  error?: string;
}

export default function MeetingMethodSelector({
  value,
  onChange,
  error,
}: MeetingMethodSelectorProps) {
  const t = useTranslations("appointments.methods");

  return (
    <fieldset className="space-y-2">
      <legend className="sr-only">{t("legend")}</legend>

      <div className="grid grid-cols-3 gap-3">
        {MEETING_METHODS.map(({ method, icon: Icon }) => {
          const isSelected = value === method;
          return (
            <button
              key={method}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onChange(method)}
              className={cn(
                "flex min-h-20 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border px-3 py-3.5 text-center transition-all outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold-normal)]",
                isSelected
                  ? "border-[var(--gold-normal)] bg-[var(--gold-light)] text-[var(--blue-dark)] shadow-sm ring-2 ring-[var(--gold-normal)]/30"
                  : "border-transparent bg-[var(--blue-light-hover)] text-[var(--blue-dark)] hover:border-[var(--gold-normal)]/50"
              )}
            >
              <Icon className="size-5 shrink-0" aria-hidden="true" />
              <span className="text-xs font-bold sm:text-sm">
                {t(method)}
              </span>
            </button>
          );
        })}
      </div>

      {error && (
        <p role="alert" className="text-xs font-medium text-[var(--color-error)]">
          {error}
        </p>
      )}
    </fieldset>
  );
}
