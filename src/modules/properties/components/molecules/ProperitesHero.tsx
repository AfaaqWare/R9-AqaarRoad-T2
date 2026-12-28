
import { AddProperitesHeroImage } from '@/assets/images/images';
import { AddPropertiesSteps } from '@/shared/utils/AddPropesritesSteps';
import { Check } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function ProperitesHero() {
    const t = useTranslations('property.add.hero');
    const steps = useTranslations('property.add.steps');
    return (
        <section
            aria-labelledby="add-property-heading"
            className="relative flex min-h-[268px] flex-col items-start text-center  justify-end overflow-hidden  px-4 py-10  text-blue-light"
            style={{
                backgroundImage: `linear-gradient(90deg, color-mix(in srgb, var(--blue-dark) 26%, transparent), color-mix(in srgb, var(--blue-dark) 28%, transparent)), url(${AddProperitesHeroImage.src})`,
                backgroundPosition: 'center',
                backgroundSize: 'cover',
            }}
        >
            <div>

                <span className="mb-2 inline-flex items-center  gap-2 rounded-full border border-blue-dark bg-gold px-4 py-1.5 text-xs font-bold text-blue-dark">
                    <span aria-hidden className="size-2 rounded-full bg-blue-dark" />
                    {t('badge')}
                </span>
                <h1 id="add-property-heading" className="text-3xl font-black md:text-4xl">{t('title')}</h1>
                <p className="mt-3 max-w-2xl text-base font-bold leading-relaxed md:text-lg">
                    {t('description')}
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-bold text-blue-dark">
                    {AddPropertiesSteps.map((step) => (
                        <span key={step} className="inline-flex items-center gap-1.5 text-white">
                            {steps(step)}
                            <span className="flex size-5 items-center justify-center rounded-full ">
                                <Check className='text-green-500 bg-green-400/40 rounded-full size-4' />
                            </span>
                        </span>
                    ))}
                </div>
            </div>
        </section>
    )
}
