'use client';

import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { AUTH_TABS } from '@/modules/auth/utils/auth';

export default function AuthIntro() {
  const t = useTranslations('auth');
  const pathname = usePathname();
  const tab = AUTH_TABS.find((item) => item.href === pathname) ?? AUTH_TABS[1];

  return (
    <>
      <h1 className="text-lg font-bold">{t(`${tab.key}.title`)}</h1>
      <p className="mt-1 text-md font-medium">{t(`${tab.key}.subtitle`)}</p>
    </>
  );
}