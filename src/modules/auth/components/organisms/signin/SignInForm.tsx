'use client';

import { useState, type FormEvent } from 'react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import AuthButton from '../../atoms/signin/AuthButton';
import EmailField from '../../molucules/signin/EmailField'; // folder name kept as in your repo; rename to "molecules" when you can
import PasswordField from '../../molucules/signin/PasswordField';
import { useSignIn } from '@/modules/auth/hooks/useSignIn';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isBadCredentials(error: unknown) {
  const status = (error as { response?: { status?: number } })?.response?.status;
  return status === 400 || status === 401;
}

export default function SignInForm() {
  const t = useTranslations('auth.signIn');
  const signIn = useSignIn();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim() || !password) return setError(t('missingFields'));
    if (!EMAIL_REGEX.test(email.trim())) return setError(t('invalidEmail'));
    setError('');

    signIn.mutate(
      { email: email.trim(), password },
      { onError: (err) => setError(t(isBadCredentials(err) ? 'invalidCredentials' : 'serverError')) },
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="mx-auto mt-7 flex w-full max-w-[881px] flex-col gap-7">
      <p role="alert" className="min-h-6 text-center text-sm font-medium text-red-700">{error}</p>
      
      <EmailField label={t('email')} value={email} onChange={setEmail} />
      <PasswordField label={t('password')} value={password} onChange={setPassword} />

      <Link href="/forgot-password" className="-mt-3 text-sm text-secondary hover:underline">
        {t('forgotPassword')}
      </Link>

      <AuthButton type="submit" disabled={signIn.isPending}>
        {signIn.isPending ? t('submitting') : t('submit')}
      </AuthButton>
    </form>
  );
}