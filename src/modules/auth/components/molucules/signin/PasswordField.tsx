'use client';

import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { useTranslations } from 'next-intl';
import FieldLabel from '../../atoms/signin/FieldLabel';

type Props = { label: string; value: string; onChange: (value: string) => void };

export default function PasswordField({ label, value, onChange }: Props) {
  const t = useTranslations('auth.signIn');
  const [visible, setVisible] = useState(false);
  const Icon = visible ? Eye : EyeOff;

  return (
    <div>
      <FieldLabel htmlFor="password">{label}</FieldLabel>
      <div className="flex flex-row-reverse h-[58px] items-center rounded-lg bg-field px-7">
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? t('hidePassword') : t('showPassword')}
          aria-pressed={visible}
          className="focus-ring flex size-[22px] shrink-0 cursor-pointer items-center justify-center text-field-text"
        >
          <Icon size={22} aria-hidden />
        </button>
        <input
          id="password"
          name="password"
          type={visible ? 'text' : 'password'}
          autoComplete="current-password"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-full min-w-0 flex-1 bg-field text-start text-base text-field-text outline-none"
        />
      </div>
    </div>
  );
}