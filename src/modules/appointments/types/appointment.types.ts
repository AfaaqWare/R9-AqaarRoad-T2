export type AppointmentMethod = "InPerson" | "PhoneCall" | "VideoCall";

export type MeetingMethodRawValue = AppointmentMethod;

export type AppointmentStatus =
  | "Pending"
  | "Confirmed"
  | "Completed"
  | "Cancelled"
  | "Rejected"
  | "NoShow";

export type AppointmentServiceType =
  | "valuation"
  | "visit"
  | "consultation"
  | "legalReview";

export type ServiceTypeId = AppointmentServiceType;

export interface AppointmentItem {
  id: string;
  propertyInquiryId: string;
  propertyId: string;
  propertyTitle: string;
  inquirerId: string;
  assignedToUserId: string | null;
  propertyOwnerId: string;
  scheduledAtUtc: string;
  endsAtUtc: string;
  method: AppointmentMethod;
  status: AppointmentStatus;
  notes: string | null;
  confirmedAtUtc: string | null;
  completedAtUtc: string | null;
}

export interface GetAppointmentsParams {
  Page?: number;
  PageSize?: number;
  Status?: AppointmentStatus;
  PropertyId?: string;
  ScheduledFromUtc?: string;
  ScheduledToUtc?: string;
  ParticipantId?: string;
}

export interface PaginatedAppointmentsResponse {
  items: AppointmentItem[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}

export interface ScheduleAppointmentRequest {
  scheduledAtUtc: string;
  endsAtUtc: string;
  method: AppointmentMethod;
  notes: string | null;
}

export interface BookingFormValues {
  fullName: string;
  phone: string;
  email: string;
  notes: string;
  method: AppointmentMethod;
}

export type PropertyInquirySource =
  | "Website"
  | "MobileApp"
  | "PhoneCall"
  | "WalkIn"
  | "Referral"
  | "SocialMedia"
  | "Other";

export type PropertyInquiryStatus =
  | "New"
  | "Contacted"
  | "Converted"
  | "Lost"
  | "Spam"
  | "Cancelled";

export interface CreatePropertyInquiryRequest {
  propertyId: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  message: string;
  source: PropertyInquirySource;
}

export interface PropertyInquiryResponse {
  id: string;
  propertyId: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  message: string;
  status: PropertyInquiryStatus;
  source: PropertyInquirySource;
  createdAtUtc: string;
}
