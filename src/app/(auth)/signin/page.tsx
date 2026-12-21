import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import SignInForm from '@/modules/auth/components/organisms/signin/SignInForm';

export const instant = false;

export default async function SignInPage() {
  const t = await getTranslations('auth.signIn');
  return (
    <>
      <SignInForm />
      <p className="mt-3 text-center text-md font-semibold text-secondary">
        {t('noAccount')}{' '}
        <Link href="/register" className="font-extrabold hover:underline">{t('createAccount')}</Link>
      </p>
    </>
  );
}
