
'use client';

import { useLocale } from 'next-intl';
import FieldLabel from '../../atoms/signin/FieldLabel';

type Props = {
  label: string;
  value: string;
  onChange: (value: string) => void;
};

export default function PhoneField({ label, value, onChange }: Props) {
  const locale = useLocale();
  const isRTL = locale === 'ar';

  return (
    <div>
      <FieldLabel htmlFor="phone">{label}</FieldLabel>

      <div
        dir={isRTL ? 'rtl' : 'ltr'}
        className="flex flex-row-reverse gap-4 sm:gap-8"
      >
        <div className="flex h-[58px] w-[86px] shrink-0 items-center justify-center rounded-lg bg-field text-base font-medium text-field-text sm:w-[120px]">
          <span dir="ltr">+20</span>
        </div>

        <input
          id="phone"
          name="phone"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          dir={isRTL ? 'rtl' : 'ltr'}
          value={value}
          onChange={(e) => onChange(e.target.value.replace(/[^\d\s-]/g, ''))}
          className="focus-ring h-[58px] min-w-0 flex-1 rounded-lg bg-field px-6 text-start text-base text-field-text outline-none"
        />
      </div>
    </div>
  );
}
