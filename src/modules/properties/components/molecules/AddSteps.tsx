'use client';

import { usePathname } from 'next/navigation';
import { AddPropertiesSteps } from '@/shared/utils/AddPropesritesSteps';
import { Check } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';

const stepSlugs = ['type', 'details', 'media', 'price'] as const;

export default function AddSteps() {
    const pathname = usePathname();
    const locale = useLocale();
    const t = useTranslations('property.add.steps');
    const slug = pathname.split('/').filter(Boolean).at(-1);
    const currentIndex = stepSlugs.indexOf(slug as (typeof stepSlugs)[number]);

    return (
        <section className="mx-auto flex w-full max-w-7xl flex-col items-center gap-8 px-4 py-12 md:px-8 lg:py-16">
            <div className="w-full max-w-[748px]">
                <ol className="grid grid-cols-4 items-start" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
                    {AddPropertiesSteps.map((step, index) => {
                        const active = index === currentIndex;
                        const complete = index < currentIndex;
                        return (
                            <li key={step} aria-current={active ? 'step' : undefined} className="relative flex min-w-0 flex-col items-center gap-2 text-center">
                                {index > 0 && (
                                    <span aria-hidden className={`absolute end-1/2 top-[1.15rem] h-px w-full ${index <= currentIndex ? 'bg-gold' : 'bg-border'}`} />
                                )}
                                <span className={`relative z-10 flex size-10 items-center justify-center rounded-md border border-gold text-sm font-semibold ${active || complete ? 'bg-secondary text-blue-light' : 'bg-panel text-foreground'}`}>
                                    {complete ? <Check size={18} /> : index + 1}
                                </span>
                                <span className={`text-[11px] font-bold leading-tight sm:text-sm ${active ? 'text-secondary' : 'text-muted-foreground'}`}>{t(step)}</span>
                            </li>
                        );
                    })}
                </ol>
            </div>
        </section>
    );
}
