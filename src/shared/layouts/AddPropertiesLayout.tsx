import type { ReactNode } from 'react';
import ProperitesHero from '@/modules/guest/components/organisms/addProperites/ProperitesHero';
import AdvicesBanner from '@/modules/guest/components/organisms/addProperites/AdvicesBanner';
import AddSteps from '@/modules/guest/components/organisms/addProperites/AddSteps';

export default function AddPropertiesLayout({ children }: { children: ReactNode }) {
  return (
    <div className="bg-background">
      <ProperitesHero />
      <AddSteps />
      <section className="mx-auto flex w-full max-w-5xl flex-col items-center gap-8 px-4 py-12 md:px-8 lg:py-16">
        <div className="container">{children}</div>
      </section>
      <section className="mx-auto w-full max-w-7xl px-4 pb-12 md:px-8">
        <AdvicesBanner />
      </section>
    </div>
  );
}
