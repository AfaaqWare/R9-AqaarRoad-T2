"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Building2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/shared/utils/getApiErrorMessage";
import { useAppointments } from "../../hooks/useAppointments";
import { useCreatePropertyInquiry } from "../../hooks/useCreatePropertyInquiry";
import type {
  AppointmentServiceType,
  BookingFormValues,
} from "../../types/appointment.types";
import { isoUtcToLocalDateKey, toDateKey } from "../../utils/calendar";
import { APPOINTMENT_SERVICES } from "../../utils/data";
import BookingCalendar from "../molecules/BookingCalendar";
import BookingForm from "../molecules/BookingForm";
import ServiceTypeCard from "../molecules/ServiceTypeCard";

export default function AppointmentBookingSection() {
  const t = useTranslations("appointments");
  const searchParams = useSearchParams();
  const propertyId = searchParams.get("propertyId")?.trim() || "";

  const { data: appointmentsData } = useAppointments();
  const createInquiryMutation = useCreatePropertyInquiry();

  const [selectedService, setSelectedService] =
    useState<AppointmentServiceType>("valuation");
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [dateError, setDateError] = useState<string | null>(null);

  const bookedDateKeys = useMemo(() => {
    const keys = new Set<string>();
    const items = appointmentsData?.items ?? [];
    for (const item of items) {
      if (item.status === "Cancelled" || item.status === "Rejected") continue;
      const key = isoUtcToLocalDateKey(item.scheduledAtUtc);
      if (key) keys.add(key);
    }
    return keys;
  }, [appointmentsData]);

  const handleSelectDate = (date: Date) => {
    setSelectedDate(date);
    setDateError(null);
  };

  const handleBookingSubmit = (
    values: BookingFormValues,
    resetForm: () => void
  ) => {
    if (!propertyId) {
      toast.error(t("missingProperty.submitError"));
      return;
    }

    if (!selectedDate) {
      const msg = t("errors.dateRequired");
      setDateError(msg);
      toast.error(msg);
      return;
    }

    setDateError(null);

    const serviceLabel = t(`services.items.${selectedService}.title`);
    const dateLabel = toDateKey(selectedDate);
    const methodLabel = t(`methods.${values.method}`);
    const summary = `[${serviceLabel}] ${dateLabel} - ${methodLabel}`;
    const trimmedNotes = values.notes.trim();
    const message = trimmedNotes ? `${summary}\n${trimmedNotes}` : summary;

    createInquiryMutation.mutate(
      {
        propertyId,
        contactName: values.fullName.trim(),
        contactEmail: values.email.trim(),
        contactPhone: values.phone.trim(),
        message,
        source: "Website",
      },
      {
        onSuccess: () => {
          toast.success(t("messages.bookingConfirmed"));
          resetForm();
          setSelectedDate(null);
        },
        onError: (err) => {
          toast.error(getApiErrorMessage(err, t("errors.submitFailed")));
        },
      }
    );
  };

  if (!propertyId) {
    return (
      <section className="ds-bg w-full py-16 sm:py-20">
        <div className="ds-container">
          <div className="mx-auto flex max-w-xl flex-col items-center rounded-2xl border border-[var(--gold-normal)]/35 bg-[var(--gold-light)] px-6 py-12 text-center shadow-sm sm:px-10">
            <span
              aria-hidden="true"
              className="flex size-14 items-center justify-center rounded-full bg-[var(--gold-normal)]/15 text-[var(--gold-dark)]"
            >
              <Building2 className="size-7" />
            </span>

            <h2 className="ds-text-blue-dark mt-5 text-xl font-bold sm:text-2xl">
              {t("missingProperty.title")}
            </h2>
            <p className="ds-text-secondary mt-2.5 text-sm leading-relaxed sm:text-base">
              {t("missingProperty.description")}
            </p>

            <Link
              href="/properties"
              className="mt-7 inline-flex h-11 items-center justify-center rounded-xl bg-[var(--gold-normal)] px-7 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[var(--gold-normal-hover)] focus-visible:ring-2 focus-visible:ring-[var(--gold-normal)] focus-visible:outline-none sm:text-base"
            >
              {t("missingProperty.browseProperties")}
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* 1. Service selection section */}
      <section className="w-full bg-[var(--blue-light-hover)] py-12 sm:py-14">
        <div className="ds-container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="ds-text-blue-dark text-xl font-bold sm:text-2xl">
              {t("services.title")}
            </h2>
            <p className="ds-text-secondary mt-2 text-sm sm:text-base">
              {t("services.subtitle")}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {APPOINTMENT_SERVICES.map(({ key, icon }) => (
              <ServiceTypeCard
                key={key}
                icon={icon}
                title={t(`services.items.${key}.title`)}
                description={t(`services.items.${key}.description`)}
                selected={selectedService === key}
                onSelect={() => setSelectedService(key)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 2. Two-column booking form + calendar section */}
      <section className="ds-bg w-full py-12 sm:py-16">
        <div className="ds-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <BookingForm
                onSubmitForm={handleBookingSubmit}
                isSubmitting={createInquiryMutation.isPending}
              />
            </div>

            <div className="lg:col-span-6">
              <BookingCalendar
                selectedDate={selectedDate}
                onSelectDate={handleSelectDate}
                bookedDateKeys={bookedDateKeys}
                dateError={dateError}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
