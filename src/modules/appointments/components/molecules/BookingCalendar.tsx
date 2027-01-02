"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import {
  formatMonthYear,
  getMonthGrid,
  getWeekdayHeaders,
  isSameCalendarDay,
} from "../../utils/calendar";

interface BookingCalendarProps {
  selectedDate: Date | null;
  onSelectDate: (date: Date) => void;
  bookedDateKeys: ReadonlySet<string>;
  dateError?: string | null;
}

export default function BookingCalendar({
  selectedDate,
  onSelectDate,
  bookedDateKeys,
  dateError,
}: BookingCalendarProps) {
  const t = useTranslations("appointments.calendar");
  const locale = useLocale();

  const today = useMemo(() => new Date(), []);
  const [viewMonth, setViewMonth] = useState(() => ({
    year: selectedDate ? selectedDate.getFullYear() : today.getFullYear(),
    month: selectedDate ? selectedDate.getMonth() : today.getMonth(),
  }));

  const cells = useMemo(
    () => getMonthGrid(viewMonth.year, viewMonth.month, today),
    [viewMonth.year, viewMonth.month, today]
  );

  const weekdayHeaders = useMemo(() => getWeekdayHeaders(locale), [locale]);
  const monthLabel = useMemo(
    () => formatMonthYear(viewMonth.year, viewMonth.month, locale),
    [viewMonth.year, viewMonth.month, locale]
  );

  const handlePrevMonth = () => {
    setViewMonth((prev) =>
      prev.month === 0
        ? { year: prev.year - 1, month: 11 }
        : { year: prev.year, month: prev.month - 1 }
    );
  };

  const handleNextMonth = () => {
    setViewMonth((prev) =>
      prev.month === 11
        ? { year: prev.year + 1, month: 0 }
        : { year: prev.year, month: prev.month + 1 }
    );
  };

  return (
    <div className="flex flex-col">
      <div className="text-start">
        <h2 className="ds-text-blue-dark text-xl font-bold sm:text-2xl">
          {t("title")}
        </h2>
        <p className="ds-text-secondary mt-1 text-sm sm:text-base">
          {t("subtitle")}
        </p>
      </div>

      <div className="mt-5 overflow-hidden rounded-2xl border border-border/70 bg-[var(--color-bg-card)] shadow-sm">
        {/* Month navigation header */}
        <div className="flex items-center justify-center gap-4 bg-[var(--color-form)] px-4 py-3">
          <button
            type="button"
            onClick={handlePrevMonth}
            aria-label={t("prevMonth")}
            className="ds-text-blue-dark inline-flex size-8 cursor-pointer items-center justify-center rounded-lg transition-colors hover:bg-[var(--blue-light-hover)] focus-visible:ring-2 focus-visible:ring-[var(--gold-normal)]"
          >
            <ChevronLeft className="size-4 rtl:rotate-180" aria-hidden="true" />
          </button>

          <span className="ds-text-blue-dark min-w-36 text-center text-sm font-bold sm:text-base">
            {monthLabel}
          </span>

          <button
            type="button"
            onClick={handleNextMonth}
            aria-label={t("nextMonth")}
            className="ds-text-blue-dark inline-flex size-8 cursor-pointer items-center justify-center rounded-lg transition-colors hover:bg-[var(--blue-light-hover)] focus-visible:ring-2 focus-visible:ring-[var(--gold-normal)]"
          >
            <ChevronRight className="size-4 rtl:rotate-180" aria-hidden="true" />
          </button>
        </div>

        {/* 7-day weekday header (Sun-Sat) */}
        <div className="grid grid-cols-7 border-b border-border/60 bg-[var(--color-bg-card)]">
          {weekdayHeaders.map((dayName, idx) => (
            <div
              key={idx}
              className="ds-text-secondary border-e border-border/40 py-2.5 text-center text-xs font-semibold last:border-e-0"
            >
              {dayName}
            </div>
          ))}
        </div>

        {/* Calendar days grid */}
        <div className="grid grid-cols-7">
          {cells.map((cell) => {
            const isBooked =
              cell.inCurrentMonth && bookedDateKeys.has(cell.dateKey);
            const isDisabled = !cell.inCurrentMonth || cell.isPast || isBooked;
            const isSelected =
              !isDisabled &&
              selectedDate !== null &&
              isSameCalendarDay(cell.date, selectedDate);

            return (
              <div
                key={cell.dateKey}
                className="border-e border-b border-border/40 p-1 last:border-e-0 sm:p-1.5"
              >
                <button
                  type="button"
                  disabled={isDisabled}
                  aria-pressed={isSelected}
                  aria-label={cell.dateKey}
                  onClick={() => onSelectDate(cell.date)}
                  className={cn(
                    "flex h-10 w-full items-center justify-center rounded-lg text-xs font-medium transition-all outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold-normal)] sm:h-11 sm:text-sm",
                    !cell.inCurrentMonth &&
                      "cursor-not-allowed text-muted-foreground/35",
                    cell.inCurrentMonth &&
                      cell.isPast &&
                      !isBooked &&
                      "cursor-not-allowed text-muted-foreground/45",
                    isBooked &&
                      "cursor-not-allowed bg-[var(--blue-normal)] font-semibold text-white",
                    isSelected &&
                      "bg-[var(--gold-normal)] font-semibold text-white ring-2 ring-[var(--gold-dark)]/30",
                    !isDisabled &&
                      !isSelected &&
                      "ds-text-primary cursor-pointer hover:bg-[var(--gold-light)]",
                    cell.isToday &&
                      !isSelected &&
                      !isBooked &&
                      "border border-[var(--gold-normal)] font-bold"
                  )}
                >
                  {cell.dayNumber}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Legend row */}
      <div className="mt-3 flex flex-wrap items-center gap-5 text-xs font-semibold sm:text-sm">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="inline-block size-3 rounded-xs bg-[var(--blue-normal)]"
          />
          <span className="ds-text-blue-dark underline decoration-[var(--blue-normal)]/50 underline-offset-4">
            {t("booked")}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="inline-block size-3 rounded-xs bg-[var(--gold-normal)]"
          />
          <span className="ds-text-blue-dark">{t("selected")}</span>
        </div>
      </div>

      {dateError && (
        <p
          role="alert"
          className="mt-2 text-xs font-medium text-[var(--color-error)]"
        >
          {dateError}
        </p>
      )}
    </div>
  );
}
