export interface CalendarDayCell {
  date: Date;
  dateKey: string;
  dayNumber: number;
  inCurrentMonth: boolean;
  isPast: boolean;
  isToday: boolean;
}

export function toDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function isoUtcToLocalDateKey(isoUtc: string): string {
  const parsed = new Date(isoUtc);
  if (Number.isNaN(parsed.getTime())) return "";
  return toDateKey(parsed);
}

export function isSameCalendarDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function isPastCalendarDay(date: Date, reference = new Date()): boolean {
  const candidate = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate()
  );
  const today = new Date(
    reference.getFullYear(),
    reference.getMonth(),
    reference.getDate()
  );
  return candidate.getTime() < today.getTime();
}

export function getMonthGrid(
  year: number,
  month: number,
  reference = new Date()
): CalendarDayCell[] {
  const firstOfMonth = new Date(year, month, 1);
  const startOffset = firstOfMonth.getDay(); // 0 = Sun .. 6 = Sat
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const totalCells = Math.ceil((startOffset + daysInMonth) / 7) * 7;

  const cells: CalendarDayCell[] = [];
  for (let i = 0; i < totalCells; i++) {
    const cellDate = new Date(year, month, 1 - startOffset + i);
    cells.push({
      date: cellDate,
      dateKey: toDateKey(cellDate),
      dayNumber: cellDate.getDate(),
      inCurrentMonth:
        cellDate.getFullYear() === year && cellDate.getMonth() === month,
      isPast: isPastCalendarDay(cellDate, reference),
      isToday: isSameCalendarDay(cellDate, reference),
    });
  }

  return cells;
}

export function formatMonthYear(
  year: number,
  month: number,
  locale: string
): string {
  const sampleDate = new Date(year, month, 1);
  return new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
  }).format(sampleDate);
}

export function getWeekdayHeaders(locale: string): string[] {
  const formatter = new Intl.DateTimeFormat(locale, { weekday: "short" });
  // 2026-01-04 is a Sunday
  return Array.from({ length: 7 }, (_, idx) =>
    formatter.format(new Date(2026, 0, 4 + idx))
  );
}

export function formatTimeSlotLabel(startHour: number, locale: string): string {
  const sample = new Date(2026, 0, 1, startHour, 0, 0, 0);
  return new Intl.DateTimeFormat(locale, {
    hour: "2-digit",
    minute: "2-digit",
  }).format(sample);
}

export function buildSlotUtcRange(
  selectedDate: Date,
  startHour: number
): { scheduledAtUtc: string; endsAtUtc: string } {
  const start = new Date(
    selectedDate.getFullYear(),
    selectedDate.getMonth(),
    selectedDate.getDate(),
    startHour,
    0,
    0,
    0
  );
  const end = new Date(start.getTime() + 60 * 60 * 1000);

  return {
    scheduledAtUtc: start.toISOString(),
    endsAtUtc: end.toISOString(),
  };
}
