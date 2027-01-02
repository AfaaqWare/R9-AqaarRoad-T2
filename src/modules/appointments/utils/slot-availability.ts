import type {
  AppointmentItem,
  AppointmentStatus,
} from "../types/appointment.types";
import {
  APPOINTMENT_SLOT_DURATION_HOURS,
  DEFAULT_TIME_SLOT_HOURS,
} from "./booking-draft";
import { isPastCalendarDay, parseDateKey, toDateKey } from "./calendar";

const INACTIVE_APPOINTMENT_STATUSES: ReadonlySet<AppointmentStatus> = new Set([
  "Cancelled",
  "Rejected",
  "Completed",
  "NoShow",
]);

const SLOT_DURATION_MS = APPOINTMENT_SLOT_DURATION_HOURS * 60 * 60 * 1000;

export function isActivePropertyAppointment(
  appointment: AppointmentItem,
  propertyId?: string
): boolean {
  if (INACTIVE_APPOINTMENT_STATUSES.has(appointment.status)) {
    return false;
  }

  if (propertyId) {
    return (
      appointment.propertyId.trim().toLowerCase() ===
      propertyId.trim().toLowerCase()
    );
  }

  return true;
}

export function getActivePropertyAppointments(
  appointments: readonly AppointmentItem[],
  propertyId: string
): AppointmentItem[] {
  if (!propertyId) return [];
  return appointments.filter((item) =>
    isActivePropertyAppointment(item, propertyId)
  );
}

export function getSlotIntervalMs(
  date: Date,
  startHour: number
): { startMs: number; endMs: number } {
  const startMs = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
    startHour,
    0,
    0,
    0
  ).getTime();

  return {
    startMs,
    endMs: startMs + SLOT_DURATION_MS,
  };
}

export function isSlotInPast(
  date: Date,
  startHour: number,
  now = new Date()
): boolean {
  if (isPastCalendarDay(date, now)) return true;
  const { startMs } = getSlotIntervalMs(date, startHour);
  return startMs <= now.getTime();
}

export function hasSlotConflict(
  date: Date,
  startHour: number,
  appointments: readonly AppointmentItem[],
  propertyId: string
): boolean {
  const { startMs: candidateStart, endMs: candidateEnd } = getSlotIntervalMs(
    date,
    startHour
  );

  for (const appt of appointments) {
    if (!isActivePropertyAppointment(appt, propertyId)) continue;

    const apptStart = Date.parse(appt.scheduledAtUtc);
    if (Number.isNaN(apptStart)) continue;

    const parsedEnd = appt.endsAtUtc ? Date.parse(appt.endsAtUtc) : Number.NaN;
    const apptEnd =
      !Number.isNaN(parsedEnd) && parsedEnd > apptStart
        ? parsedEnd
        : apptStart + SLOT_DURATION_MS;

    if (candidateStart < apptEnd && candidateEnd > apptStart) {
      return true;
    }
  }

  return false;
}

export function isSlotAvailable(
  date: Date,
  startHour: number,
  appointments: readonly AppointmentItem[],
  propertyId: string,
  now = new Date()
): boolean {
  return (
    !isSlotInPast(date, startHour, now) &&
    !hasSlotConflict(date, startHour, appointments, propertyId)
  );
}

/**
 * Returns calendar day keys ("YYYY-MM-DD") where at least one active
 * appointment exists for the property and every slot in DEFAULT_TIME_SLOT_HOURS
 * is either booked or already in the past.
 */
export function getFullyBookedDateKeys(
  appointments: readonly AppointmentItem[],
  propertyId: string,
  now = new Date()
): Set<string> {
  const active = getActivePropertyAppointments(appointments, propertyId);
  const candidateDayKeys = new Set<string>();

  for (const appt of active) {
    const parsedStart = new Date(appt.scheduledAtUtc);
    if (!Number.isNaN(parsedStart.getTime())) {
      candidateDayKeys.add(toDateKey(parsedStart));
    }
  }

  const fullyBooked = new Set<string>();
  for (const dateKey of candidateDayKeys) {
    const dayDate = parseDateKey(dateKey);
    if (!dayDate || isPastCalendarDay(dayDate, now)) continue;

    const hasAnyAvailableSlot = DEFAULT_TIME_SLOT_HOURS.some((hour) =>
      isSlotAvailable(dayDate, hour, active, propertyId, now)
    );

    if (!hasAnyAvailableSlot) {
      fullyBooked.add(dateKey);
    }
  }

  return fullyBooked;
}
