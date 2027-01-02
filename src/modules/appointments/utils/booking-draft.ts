import type {
  MeetingMethodRawValue,
  ServiceTypeId,
} from "../types/appointment.types";

export type { MeetingMethodRawValue, ServiceTypeId };

export const APPOINTMENT_DRAFT_STORAGE_KEY = "appointment-draft";
export const APPOINTMENT_REVIEW_ROUTE = "/appointments/review";
export const APPOINTMENT_SUCCESS_ROUTE = "/appointments/success";
export const APPOINTMENT_SLOT_DURATION_HOURS = 1;

export const DEFAULT_TIME_SLOT_HOURS = [
  9, 10, 11, 12, 13, 14, 15, 16,
] as const;

export type TimeSlotHour = (typeof DEFAULT_TIME_SLOT_HOURS)[number];

export interface AppointmentBookingDraft {
  propertyId: string;
  service: ServiceTypeId;
  date: string;
  startHour: number;
  method: MeetingMethodRawValue;
  fullName: string;
  phone: string;
  email: string;
  notes: string | null;
}

const VALID_SERVICES: ReadonlySet<string> = new Set<ServiceTypeId>([
  "valuation",
  "visit",
  "consultation",
  "legalReview",
]);

const VALID_METHODS: ReadonlySet<string> = new Set<MeetingMethodRawValue>([
  "VideoCall",
  "PhoneCall",
  "InPerson",
]);

const VALID_HOURS: ReadonlySet<number> = new Set<number>(
  DEFAULT_TIME_SLOT_HOURS
);

const DATE_KEY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function isValidAppointmentDraft(
  value: unknown
): value is AppointmentBookingDraft {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.propertyId === "string" &&
    candidate.propertyId.trim().length > 0 &&
    typeof candidate.service === "string" &&
    VALID_SERVICES.has(candidate.service) &&
    typeof candidate.date === "string" &&
    DATE_KEY_PATTERN.test(candidate.date) &&
    typeof candidate.startHour === "number" &&
    VALID_HOURS.has(candidate.startHour) &&
    typeof candidate.method === "string" &&
    VALID_METHODS.has(candidate.method) &&
    typeof candidate.fullName === "string" &&
    typeof candidate.phone === "string" &&
    typeof candidate.email === "string" &&
    (candidate.notes === null || typeof candidate.notes === "string")
  );
}

export function saveAppointmentDraft(draft: AppointmentBookingDraft): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(
      APPOINTMENT_DRAFT_STORAGE_KEY,
      JSON.stringify(draft)
    );
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function loadAppointmentDraft(
  expectedPropertyId?: string
): AppointmentBookingDraft | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(APPOINTMENT_DRAFT_STORAGE_KEY);
    if (!raw) return null;

    const parsed: unknown = JSON.parse(raw);
    if (!isValidAppointmentDraft(parsed)) return null;

    if (
      expectedPropertyId &&
      parsed.propertyId.trim() !== expectedPropertyId.trim()
    ) {
      return null;
    }

    return {
      ...parsed,
      notes:
        typeof parsed.notes === "string"
          ? parsed.notes.trim() || null
          : null,
    };
  } catch {
    return null;
  }
}

export function clearAppointmentDraft(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(APPOINTMENT_DRAFT_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
