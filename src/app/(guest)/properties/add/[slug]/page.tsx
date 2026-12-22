import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import StepButton from '@/modules/properties/components/atoms/StepButton';
import { AddPropertiesSteps } from '@/shared/utils/AddPropesritesSteps';

const stepSlugs = ['type', 'details', 'media', 'price'] as const;

export default async function AddPropertyStepPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const currentIndex = stepSlugs.indexOf(slug as (typeof stepSlugs)[number]);
  if (currentIndex === -1) notFound();

  const previousSlug = stepSlugs[currentIndex - 1];
  const nextSlug = stepSlugs[currentIndex + 1];

  return (
    <section className="">
      <div className="mt-6 flex items-center justify-between gap-4">
        {nextSlug ? (
          <Link href={`/properties/add/${nextSlug}`}>
            <StepButton><ArrowRight size={16} aria-hidden className="ltr:rotate-180" />التالي</StepButton>
          </Link>
        ) : (
          <StepButton disabled>نشر الإعلان</StepButton>
        )}
        {previousSlug ? (
          <Link href={`/properties/add/${previousSlug}`}>
            <StepButton variant="outline">السابق<ArrowLeft size={16} aria-hidden className="ltr:rotate-180" /></StepButton>
          </Link>
        ) : (
          <div className='hidden'>
          <StepButton  variant="outline" disabled>??????<ArrowLeft size={16} aria-hidden className="ltr:rotate-180" /></StepButton>
          </div>
        )}
      </div>
    </section>
  );
}
