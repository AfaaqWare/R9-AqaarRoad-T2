
import Image from "next/image";
import { PartnersLogos } from "../../utils/PartnersLogos";
import { Marquee } from "@/shared/components/ui/marquee";
import { getTranslations } from "next-intl/server";

export default async function PartnersSection() {
    const t = await getTranslations("guest.home.partners");
    return (
        <section className="container py-10">
            <div className="flex flex-col gap-2 justify-center items-center text-center uppercase mb-8">
                <h2 className="text-blue-dark font-bold text-2xl leading-9">
                    {t("title")}
                </h2>

                <p className="text-gold-dark text-2xl leading-9">
                    {t("description")}
                </p>
            </div>

            <div className="relative mt-10 w-full overflow-hidden">
                <Marquee
                    repeat={2}
                    pauseOnHover
                    className="[--duration:35s] [--gap:3rem]"
                >
                    {PartnersLogos.map((logo, index) => (
                        <div
                            key={index}
                            className="flex size-32 shrink-0 items-center justify-center"
                        >
                            <Image
                                src={logo.src}
                                width={126}
                                height={126}
                                alt={logo.alt || "Real estate developer"}
                                className="size-32 object-contain"
                            />
                        </div>
                    ))}
                </Marquee>

                <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-linear-to-r from-background to-transparent" />

                <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-linear-to-l from-background to-transparent" />
            </div>
        </section>
    );
}
