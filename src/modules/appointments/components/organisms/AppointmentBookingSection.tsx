"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Building2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { LoadingState } from "@/core/ui-states";
import { useAppointments } from "../../hooks/useAppointments";
import type {
  AppointmentServiceType,
  BookingFormValues,
} from "../../types/appointment.types";
import {
  APPOINTMENT_REVIEW_ROUTE,
  loadAppointmentDraft,
  saveAppointmentDraft,
  type AppointmentBookingDraft,
} from "../../utils/booking-draft";
import {
  isPastCalendarDay,
  parseDateKey,
  toDateKey,
} from "../../utils/calendar";
import { APPOINTMENT_SERVICES } from "../../utils/data";
import {
  getActivePropertyAppointments,
  getFullyBookedDateKeys,
  hasSlotConflict,
  isSlotAvailable,
  isSlotInPast,
} from "../../utils/slot-availability";
import BookingCalendar from "../molecules/BookingCalendar";
import BookingForm from "../molecules/BookingForm";
import ServiceTypeCard from "../molecules/ServiceTypeCard";
import TimeSlotSelector from "../molecules/TimeSlotSelector";

const emptySubscribe = () => () => {};

interface BookingWorkspaceProps {
  propertyId: string;
  initialDraft: AppointmentBookingDraft | null;
}

function BookingWorkspace({ propertyId, initialDraft }: BookingWorkspaceProps) {
  const t = useTranslations("appointments");
  const router = useRouter();

  const { data: appointmentsData } = useAppointments(
    { PropertyId: propertyId, PageSize: 100 },
    { enabled: Boolean(propertyId) }
  );

  const [selectedService, setSelectedService] =
    useState<AppointmentServiceType>(
      () => initialDraft?.service ?? "valuation"
    );

  const [selectedDate, setSelectedDate] = useState<Date | null>(() => {
    if (!initialDraft) return null;
    const parsed = parseDateKey(initialDraft.date);
    return parsed && !isPastCalendarDay(parsed) ? parsed : null;
  });

  const [selectedHour, setSelectedHour] = useState<number | null>(() => {
    if (!initialDraft) return null;
    const parsed = parseDateKey(initialDraft.date);
    if (!parsed || isPastCalendarDay(parsed)) return null;
    return isSlotInPast(parsed, initialDraft.startHour)
      ? null
      : initialDraft.startHour;
  });

  const [dateError, setDateError] = useState<string | null>(null);
  const [slotError, setSlotError] = useState<string | null>(null);

  const activeAppointments = useMemo(
    () =>
      getActivePropertyAppointments(
        appointmentsData?.items ?? [],
        propertyId
      ),
    [appointmentsData, propertyId]
  );

  const bookedDateKeys = useMemo(
    () => getFullyBookedDateKeys(activeAppointments, propertyId),
    [activeAppointments, propertyId]
  );

  const initialFormValues = useMemo<Partial<BookingFormValues> | undefined>(
    () =>
      initialDraft
        ? {
            fullName: initialDraft.fullName,
            phone: initialDraft.phone,
            email: initialDraft.email,
            notes: initialDraft.notes ?? "",
            method: initialDraft.method,
          }
        : undefined,
    [initialDraft]
  );

  const handleSelectDate = (date: Date) => {
    setSelectedDate(date);
    setDateError(null);
    setSlotError(null);

    if (
      selectedHour !== null &&
      !isSlotAvailable(date, selectedHour, activeAppointments, propertyId)
    ) {
      setSelectedHour(null);
    }
  };

  const handleSelectHour = (hour: number) => {
    setSelectedHour(hour);
    setSlotError(null);
  };

  const handleBookingSubmit = (values: BookingFormValues) => {
    if (!propertyId) {
      toast.error(t("missingProperty.submitError"));
      return;
    }

    if (!selectedDate) {
      const msg = t("errors.dateOnlyRequired");
      setDateError(msg);
      toast.error(msg);
      return;
    }

    if (isPastCalendarDay(selectedDate)) {
      const msg = t("errors.pastDate");
      setDateError(msg);
      toast.error(msg);
      return;
    }

    setDateError(null);

    if (selectedHour === null) {
      const msg = t("errors.timeRequired");
      setSlotError(msg);
      toast.error(msg);
      return;
    }

    if (isSlotInPast(selectedDate, selectedHour)) {
      const msg = t("errors.pastSlot");
      setSelectedHour(null);
      setSlotError(msg);
      toast.error(msg);
      return;
    }

    if (
      hasSlotConflict(
        selectedDate,
        selectedHour,
        activeAppointments,
        propertyId
      )
    ) {
      const msg = t("errors.slotConflict");
      setSelectedHour(null);
      setSlotError(msg);
      toast.error(msg);
      return;
    }

    setSlotError(null);

    const trimmedNotes = values.notes.trim();
    const draft: AppointmentBookingDraft = {
      propertyId,
      service: selectedService,
      date: toDateKey(selectedDate),
      startHour: selectedHour,
      method: values.method,
      fullName: values.fullName.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      notes: trimmedNotes || null,
    };

    saveAppointmentDraft(draft);
    router.push(APPOINTMENT_REVIEW_ROUTE);
  };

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
                initialValues={initialFormValues}
              />
            </div>

            <div className="lg:col-span-6">
              <BookingCalendar
                selectedDate={selectedDate}
                onSelectDate={handleSelectDate}
                bookedDateKeys={bookedDateKeys}
                dateError={dateError}
              />
              <TimeSlotSelector
                selectedDate={selectedDate}
                selectedHour={selectedHour}
                onSelectHour={handleSelectHour}
                appointments={activeAppointments}
                propertyId={propertyId}
                error={slotError}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default function AppointmentBookingSection() {
  const t = useTranslations("appointments");
  const searchParams = useSearchParams();
  const propertyId = searchParams.get("propertyId")?.trim() || "";

  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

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

  if (!isClient) {
    return <LoadingState />;
  }

  const initialDraft = loadAppointmentDraft(propertyId);

  return (
    <BookingWorkspace
      key={propertyId}
      propertyId={propertyId}
      initialDraft={initialDraft}
    />
  );
}
