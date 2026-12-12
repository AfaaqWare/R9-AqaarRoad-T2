'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AUTH_TABS } from '@/modules/auth/utils/auth';

export default function AuthTabs() {
  const t = useTranslations('auth.signIn');
  const pathname = usePathname(); 

  return (
    <nav aria-label={t('tabsLabel')} className="mx-auto mt-12 mb-20 grid h-[73px] w-full max-w-[792px] grid-cols-2 rounded-lg bg-panel p-1 shadow-[0_4px_2px_#00000040]">
      {AUTH_TABS.map((tab) => {
        const active = (pathname === tab.href);
        return (
          <Link
            key={tab.key}
            href={tab.href}
            aria-current={active ? 'page' : undefined}
            className={`focus-ring flex items-center justify-center rounded-lg text-md font-bold transition-colors duration-300 ${active ? 'bg-secondary text-panel' : 'text-gold-dark'}`}
          >
            {t(`tabs.${tab.key}`)}
          </Link>
        );
      })}
    </nav>
  );
}