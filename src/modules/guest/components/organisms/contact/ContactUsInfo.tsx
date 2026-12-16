import { Card } from "@/shared/components/ui/card";
import { getLocale, getTranslations } from "next-intl/server";
import { PhoneIcon, PinIcon, WhatsAppIcon, MailIcon } from "@/assets/icons/icons";

export default async function ContactUsInfo() {
  const t = await getTranslations("guest.contact.info");
  const locale = await getLocale();

  const contactItems = [
    {
      id: "phone",
      title: t("phone"),
      value: t("phoneNumber"),
      description: t("workingHours"),
      icon: <PhoneIcon />,
    },
    {
      id: "address",
      title: t("address"),
      value: t("city"),
      description: t("area"),
      icon: <PinIcon />,
    },
    {
      id: "whatsapp",
      title: t("whatsapp"),
      value: t("whatsappNumber"),
      description: t("whatsappAvailability"),
      icon: <WhatsAppIcon />,
    },
    {
      id: "email",
      title: t("email"),
      value: t("emailAddress"),
      description: t("emailResponse"),
      icon: <MailIcon />,
    },
  ];

  return (
     <section
      dir={locale === "ar" ? "rtl" : "ltr"}
      className="bg-(--color-bg-blue-dark) px-6 py-24"
    >
      <div className="mx-auto flex w-full max-w-375 flex-wrap justify-center gap-8">
        {contactItems.map((item) => (
          <Card
            key={item.id}
            className="h-25.5 w-84 flex-row items-start justify-between gap-4 rounded-xl border border-(--color-bg-disabled) bg-(--gold-light) p-5 ring-0"
          >
            <div className="min-w-0 flex-1 text-start">
              <h3 className="text-base leading-5 font-bold whitespace-nowrap text-blue-dark">
                {item.title}
              </h3>
              <p className="w-fit text-base leading-5 font-medium whitespace-nowrap text-gold">
                {item.value}
              </p>
              <p className="w-full text-sm leading-5 whitespace-nowrap text-muted-foreground">
                {item.description}
              </p>
            </div>
            {item.icon}
          </Card>
        ))}
      </div>
    </section>
  );
}
