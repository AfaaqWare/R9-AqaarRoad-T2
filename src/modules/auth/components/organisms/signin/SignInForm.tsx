'use client';

import { useState, type FormEvent } from 'react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import AuthButton from '../../atoms/signin/AuthButton';
import PasswordField from '../../molucules/signin/PasswordField';
import PhoneField from '../../molucules/signin/PhoneField';

export default function SignInForm() {
  const t = useTranslations('auth.signIn');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!phone.trim() || !password) {
      setError(t('missingFields'));
      return;
    }
    setError('');
    // TODO: call the sign-in API
  }

  return (
    <form onSubmit={onSubmit} noValidate className="mx-auto mt-7 flex w-full max-w-[881px] flex-col gap-7">
      <PhoneField label={t('phone')} value={phone} onChange={setPhone} />
      <PasswordField label={t('password')} value={password} onChange={setPassword} />

      <Link href="/forgot-password" className="-mt-3 text-sm text-secondary hover:underline">
        {t('forgotPassword')}
      </Link>

      <AuthButton type="submit">{t('submit')}</AuthButton>

      <p role="alert" className="min-h-6 text-center text-sm font-medium text-red-700">{error}</p>
    </form>
  );
}