import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import StepButton from '@/modules/properties/components/atoms/StepButton';

const stepSlugs = ['type', 'details', 'media', 'price'] as const;

export default async function AddPropertyStepPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const currentIndex = stepSlugs.indexOf(slug as (typeof stepSlugs)[number]);
  if (currentIndex === -1) notFound();
  const t = await getTranslations('property.add.navigation');
  const previousSlug = stepSlugs[currentIndex - 1];
  const nextSlug = stepSlugs[currentIndex + 1];

  return (
    <section>
      <div className="mt-6 flex flex-row-reverse items-center justify-between gap-4">
        {nextSlug ? (
          <Link href={`/properties/add/${nextSlug}`}>
            <StepButton>
            {t('next')}
              <ArrowLeft size={16} aria-hidden className="ltr:rotate-180" />
            </StepButton>
          </Link>
        ) : (
          <StepButton disabled>{t('publish')}</StepButton>
        )}
        {previousSlug ? (
          <Link href={`/properties/add/${previousSlug}`}>
            <StepButton variant="outline">
              <ArrowRight size={16} aria-hidden className="ltr:rotate-180" />
              {t('previous')}
              </StepButton>
          </Link>
        ) : (
          <div className="hidden">
            <StepButton variant="outline" disabled>{t('previous')}<ArrowLeft size={16} aria-hidden className="ltr:rotate-180" /></StepButton>
          </div>
        )}
      </div>
    </section>
  );
}