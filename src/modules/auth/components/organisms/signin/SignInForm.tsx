'use client';

import { useState, type FormEvent } from 'react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import AuthButton from '../../atoms/signin/AuthButton';
import EmailField from '../../molucules/signin/EmailField';
import PasswordField from '../../molucules/signin/PasswordField';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SignInForm() {
  const t = useTranslations('auth.signIn');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError(t('missingFields'));
      return;
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      setError(t('invalidEmail'));
      return;
    }
    setError('');
    // TODO: call the sign-in API
  }

  return (
    <form onSubmit={onSubmit} noValidate className="mx-auto mt-7 flex w-full max-w-[881px] flex-col gap-7">
      <EmailField label={t('email')} value={email} onChange={setEmail} />
      <PasswordField label={t('password')} value={password} onChange={setPassword} />

      <Link href="/forgot-password" className="-mt-3 text-sm text-secondary hover:underline">
        {t('forgotPassword')}
      </Link>

      <AuthButton type="submit">{t('submit')}</AuthButton>

      <p role="alert" className="min-h-6 text-center text-sm font-medium text-red-700">{error}</p>
    </form>
  );
}