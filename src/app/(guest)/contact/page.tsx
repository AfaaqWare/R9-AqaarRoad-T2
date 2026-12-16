import ContactUsForm from "@/modules/guest/components/organisms/contact/ContactUsForm";
import ContactUsInfo from "@/modules/guest/components/organisms/contact/ContactUsInfo";
import ContactUsLocation from "@/modules/guest/components/organisms/contact/ContactUsLocation";
import Image from "next/image";
import heroImage from "@/assets/images/Rectangle 4210.png";
import { getTranslations } from "next-intl/server";
export default async function ContactPage() {
    
  const t = await getTranslations("guest.contact.hero");
  return (
    <main>
      <div className="w-full bg-[#D9D9D9]">
        <Image
          src={heroImage}
          alt={t("imageAlt")}
          priority
          sizes="100vw"
          className="h-auto w-full"
        />
      </div>
      <ContactUsForm />
      <ContactUsInfo />
      <ContactUsLocation />
    </main>
  );
}
