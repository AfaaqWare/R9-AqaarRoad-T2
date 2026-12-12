import { X } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import Link from 'next/link';

export default async function AuthHeader() {
  const t = await getTranslations('auth.signIn');
  return (
    <header className="mt-6 flex w-full items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="flex size-7 items-center justify-center rounded-[10px] border-[0.5px] border-panel bg-secondary">
          <span className="size-2.5 rounded-full bg-panel" />
        </div>
        <span className="text-md font-bold">{t('brand')}</span>
      </div>
      <Link href="/" aria-label={t('close')} className="focus-ring flex size-8 items-center justify-center transition-transform hover:scale-110">
        <X size={20} aria-hidden />
      </Link>
    </header>
  );
}