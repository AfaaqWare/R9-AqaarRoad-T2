import { Suspense } from "react";
import { LoadingState } from "@/core/ui-states";
import AppointmentBookingSection from "@/modules/appointments/components/organisms/AppointmentBookingSection";
import AppointmentFeatures from "@/modules/appointments/components/organisms/AppointmentFeatures";
import AppointmentHero from "@/modules/appointments/components/organisms/AppointmentHero";

export default function AppointmentsPage() {
  return (
    <div className="ds-bg flex w-full flex-col">
      <AppointmentHero />
      <Suspense fallback={<LoadingState />}>
        <AppointmentBookingSection />
      </Suspense>
      <AppointmentFeatures />
    </div>
  );
}
