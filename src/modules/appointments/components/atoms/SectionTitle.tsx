import type { ReactNode } from 'react';

export default function SectionTitle({ id, children }: { id: string; children: ReactNode }) {
  return (
    <div className="mb-4">
      <h3 id={id} className="text-md font-bold">{children}</h3>
      <span aria-hidden className="mt-3 block h-0.5 w-16 bg-gold" />
    </div>
  );
}