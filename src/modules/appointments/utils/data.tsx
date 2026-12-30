import type { LucideIcon } from "lucide-react";
import {
  BadgeCheck,
  Building2,
  CalendarCheck2,
  Clock,
  FileCheck2,
  Headphones,
  Home,
  MapPin,
  PhoneOutgoing,
  Users,
  Video,
} from "lucide-react";
import type {
  AppointmentMethod,
  AppointmentServiceType,
} from "../types/appointment.types";

export interface ServiceCardConfig {
  key: AppointmentServiceType;
  icon: LucideIcon;
}

export interface MeetingMethodConfig {
  method: AppointmentMethod;
  icon: LucideIcon;
}

export type AppointmentFeatureKey =
  | "fastBooking"
  | "flexibleSchedule"
  | "certifiedExperts"
  | "followUpConfirmation";

export interface FeatureCardConfig {
  key: AppointmentFeatureKey;
  icon: LucideIcon;
}

export const APPOINTMENT_SERVICES: readonly ServiceCardConfig[] = [
  { key: "valuation", icon: Home },
  { key: "visit", icon: Building2 },
  { key: "consultation", icon: Headphones },
  { key: "legalReview", icon: FileCheck2 },
] as const;

export const MEETING_METHODS: readonly MeetingMethodConfig[] = [
  { method: "VideoCall", icon: Video },
  { method: "PhoneCall", icon: PhoneOutgoing },
  { method: "InPerson", icon: MapPin },
] as const;

export const APPOINTMENT_FEATURES: readonly FeatureCardConfig[] = [
  { key: "fastBooking", icon: CalendarCheck2 },
  { key: "flexibleSchedule", icon: Clock },
  { key: "certifiedExperts", icon: Users },
  { key: "followUpConfirmation", icon: BadgeCheck },
] as const;

export const DEFAULT_TIME_SLOT_HOURS: readonly number[] = [
  9, 10, 11, 12, 13, 14, 15, 16, 17,
] as const;
