'use client';

import { useLocale } from 'next-intl';
import { numberToArabicWords } from '../../utils/numberToArabicWords';
import { numberToEnglishWords } from '../../utils/numberToEnglishWords';

const converters: Record<string, (value: number) => string> = {
  ar: numberToArabicWords,
  en: numberToEnglishWords,
};
export default function PriceInWords({ label, value }: { label: string; value: string }) {
  const locale = useLocale();
  const words = converters[locale]?.(Number(value)) ?? '';
  if (!words) return null;

  return (
    <p aria-live="polite" className="text-sm">
      <span className='font-bold'>{label}:</span> {words}
    </p>
  );
}