import Image from 'next/image';
import { projectHero } from '@/assets/images/images';
import { getTranslations } from 'next-intl/server';
import { SelectsPanel } from './SelectsPanel';

export default async function Hero() {
    const t = await getTranslations('guest.projects.hero');
    return (
        <section
            aria-labelledby="hero-heading"
            className="relative isolate flex min-h-[80vh]  flex-col items-center gap-6 bg-blue-dark pt-10 pb-32 md:aspect-[3.2/1] md:min-h-0 md:pt-[4.6vw] md:pb-28"
        >
            <Image
                src={projectHero}
                alt={'imageAlt'}
                fill
                priority
                sizes="400px"
                className="-z-20 object-cover object-[65%_center] md:object-center"
            />
            <div className="absolute inset-0 -z-10 bg-black/75" />
            <div className="flex flex-col justify-center items-center gap-5 text-start max-w-xl md:max-w-5xl">
                <h1
                    id="hero-heading"
                    className="px-4 text-center text-4xl leading-[1.24] font-bold tracking-tight text-blue-light [text-shadow:0_4px_4px_rgb(0_0_0/0.25)] md:text-fluid-xl"
                >
                    {t('title')}
                </h1>
                <p className="px-4 text-[20px] sm:text-3xl  text-center sm:text-start font-semibold tracking-tight text-blue-light [text-shadow:0_4px_4px_rgb(0_0_0/0.25)] md:text-fluid-lg">
                    {t('description')}
                </p>
            </div>

            <div className="absolute inset-x-0 bottom-5 flex justify-center px-4  sm:translate-y-1/2">
                <SelectsPanel />
            </div>
        </section>
    );
}