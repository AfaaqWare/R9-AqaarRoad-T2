import { CreditCard } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { PAYMENT_OPTIONS } from '../../utils/priceStep';
import type { PaymentOption } from '../../types/priceStep.types';
import ToggleChip from '../atoms/ToggleChip';

type Props = { selected: PaymentOption | null; onSelect: (option: PaymentOption) => void };

export default function PaymentOptions({ selected, onSelect }: Props) {
  const t = useTranslations('property.price');

  return (
    <div role="group" aria-labelledby="payment-title" className="rounded-xl border border-gold/60 bg-panel p-4">
      <div className="mb-4 flex items-center gap-2">
        <span className="flex size-6 items-center justify-center rounded-full bg-secondary text-panel">
          <CreditCard size={12} aria-hidden />
        </span>
        <h3 id="payment-title" className="text-sm font-bold">{t('paymentTitle')}</h3>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {PAYMENT_OPTIONS.map((option) => (
          <ToggleChip key={option} label={t(`payment.${option}`)} selected={selected === option} onToggle={() => onSelect(option)} />
        ))}
      </div>
    </div>
  );
}