import { getTranslations } from "next-intl/server";
import { APPOINTMENT_FEATURES } from "../../utils/data";

export default async function AppointmentFeatures() {
  const t = await getTranslations("appointments.features");

  return (
    <section className="w-full bg-[var(--blue-light-hover)] py-12 sm:py-14">
      <div className="ds-container">
        <h2 className="sr-only">{t("srTitle")}</h2>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {APPOINTMENT_FEATURES.map(({ key, icon: Icon }) => (
            <li
              key={key}
              className="flex items-center gap-4 rounded-2xl border border-[var(--gold-normal)]/35 bg-[var(--gold-light)] px-5 py-6"
            >
              <span
                aria-hidden="true"
                className="flex size-12 shrink-0 items-center justify-center rounded-full border border-[var(--gold-normal)]/40 bg-[var(--color-bg-card)] text-[var(--gold-dark)]"
              >
                <Icon className="size-5" />
              </span>

              <div className="text-start">
                <h3 className="ds-text-blue-dark text-sm font-bold sm:text-base">
                  {t(`items.${key}.title`)}
                </h3>
                <p className="ds-text-secondary mt-1 text-xs leading-relaxed sm:text-sm">
                  {t(`items.${key}.description`)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
