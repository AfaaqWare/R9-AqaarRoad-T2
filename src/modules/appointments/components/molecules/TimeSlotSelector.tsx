"use client";

import { Clock } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import type { AppointmentItem } from "../../types/appointment.types";
import {
  APPOINTMENT_SLOT_DURATION_HOURS,
  DEFAULT_TIME_SLOT_HOURS,
} from "../../utils/booking-draft";
import { formatTimeSlotRange } from "../../utils/calendar";
import {
  hasSlotConflict,
  isSlotInPast,
} from "../../utils/slot-availability";

interface TimeSlotSelectorProps {
  selectedDate: Date | null;
  selectedHour: number | null;
  onSelectHour: (hour: number) => void;
  appointments: readonly AppointmentItem[];
  propertyId: string;
  error?: string | null;
}

export default function TimeSlotSelector({
  selectedDate,
  selectedHour,
  onSelectHour,
  appointments,
  propertyId,
  error,
}: TimeSlotSelectorProps) {
  const t = useTranslations("appointments.calendar");
  const locale = useLocale();

  return (
    <div className="mt-5 rounded-2xl border border-[var(--gold-normal)]/30 bg-[var(--gold-light)] p-4">
      <div className="flex items-center gap-2">
        <Clock
          className="size-4 shrink-0 text-[var(--gold-dark)]"
          aria-hidden="true"
        />
        <span className="ds-text-blue-dark text-xs font-bold sm:text-sm">
          {t("timeSlotLabel")}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {DEFAULT_TIME_SLOT_HOURS.map((hour) => {
          const isConflicting =
            selectedDate !== null &&
            hasSlotConflict(selectedDate, hour, appointments, propertyId);
          const isPast =
            selectedDate !== null && isSlotInPast(selectedDate, hour);
          const isDisabled = !selectedDate || isConflicting || isPast;
          const isSelected = !isDisabled && selectedHour === hour;

          return (
            <button
              key={hour}
              type="button"
              disabled={isDisabled}
              aria-pressed={isSelected}
              onClick={() => onSelectHour(hour)}
              className={cn(
                "rounded-xl border px-2.5 py-2.5 text-center text-xs font-semibold transition-all outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold-normal)]",
                !selectedDate &&
                  "cursor-not-allowed border-border/50 bg-[var(--color-form)] text-muted-foreground/60",
                selectedDate &&
                  isConflicting &&
                  "cursor-not-allowed border-[var(--blue-normal)] bg-[var(--blue-normal)] text-white opacity-90",
                selectedDate &&
                  !isConflicting &&
                  isPast &&
                  "cursor-not-allowed border-border/50 bg-[var(--color-form)] text-muted-foreground/50",
                isSelected &&
                  "cursor-pointer border-[var(--gold-normal)] bg-[var(--gold-normal)] font-bold text-white shadow-xs ring-2 ring-[var(--gold-dark)]/30",
                !isDisabled &&
                  !isSelected &&
                  "ds-text-blue-dark cursor-pointer border-[var(--gold-normal)]/35 bg-[var(--color-bg-card)] hover:border-[var(--gold-normal)]"
              )}
            >
              <span dir="auto">
                {formatTimeSlotRange(
                  hour,
                  APPOINTMENT_SLOT_DURATION_HOURS,
                  locale
                )}
              </span>
            </button>
          );
        })}
      </div>

      {!selectedDate && (
        <p className="ds-text-secondary mt-2.5 text-xs">
          {t("pickDayFirst")}
        </p>
      )}

      {error && (
        <p
          role="alert"
          className="mt-2.5 text-xs font-medium text-[var(--color-error)]"
        >
          {error}
        </p>
      )}
    </div>
  );
}
