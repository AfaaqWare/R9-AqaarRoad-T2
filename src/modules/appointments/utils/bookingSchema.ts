import * as yup from "yup";
import type {
  AppointmentMethod,
  BookingFormValues,
} from "../types/appointment.types";

const VALID_METHODS: readonly AppointmentMethod[] = [
  "VideoCall",
  "PhoneCall",
  "InPerson",
];

const PHONE_PATTERN = /^\+?[0-9\s\-()]{8,20}$/;

export function createBookingSchema(
  t: (key: string) => string
): yup.ObjectSchema<BookingFormValues> {
  return yup.object({
    fullName: yup
      .string()
      .trim()
      .required(t("validation.fullNameRequired"))
      .min(2, t("validation.fullNameMin")),
    phone: yup
      .string()
      .trim()
      .required(t("validation.phoneRequired"))
      .matches(PHONE_PATTERN, t("validation.phoneInvalid")),
    email: yup
      .string()
      .trim()
      .required(t("validation.emailRequired"))
      .email(t("validation.emailInvalid")),
    notes: yup.string().defined().default(""),
    method: yup
      .mixed<AppointmentMethod>()
      .oneOf([...VALID_METHODS], t("validation.methodRequired"))
      .required(t("validation.methodRequired")),
  });
}
