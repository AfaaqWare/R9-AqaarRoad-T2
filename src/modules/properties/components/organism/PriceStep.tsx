'use client';

import { useState, type FormEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { DEFAULT_PRICE_VALUES } from '../../utils/priceStep';
import type { PaymentOption, PriceStepValues } from '../../types/priceStep.types';
import Checkbox from '../atoms/Checkbox';
import StepButton from '../atoms/StepButton';
import PaymentOptions from '../molecules/PaymentOptions';
import PriceInput from '../molecules/PriceInput';
import PriceInWords from '../molecules/PriceInWords';

type Props = {
  defaultValues?: PriceStepValues;
  pending?: boolean;
  onPrevious: () => void;
  onSubmit: (values: PriceStepValues) => void;
};

export default function PriceStep({ defaultValues = DEFAULT_PRICE_VALUES, pending, onPrevious, onSubmit }: Props) {
  const t = useTranslations('property.price');
  const [values, setValues] = useState(defaultValues);
  const [error, setError] = useState('');

  const update = <K extends keyof PriceStepValues>(key: K, value: PriceStepValues[K]) =>
    setValues((prev) => ({ ...prev, [key]: value }));

  const selectPayment = (option: PaymentOption) =>
    update('paymentOption', values.paymentOption === option ? null : option);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!Number(values.price)) return setError(t('priceRequired'));
    setError('');
    onSubmit(values);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex w-full flex-col gap-6">
      <h2 className="text-base font-bold">{t('title')}</h2>

      <PriceInput
        label={t('total')}
        currency={t('currency')}
        value={values.price}
        onChange={(price) => update('price', price)}
        error={error}
      />

      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <PriceInWords label={t('inWords')} value={values.price} />
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <Checkbox label={t('negotiable')} checked={values.negotiable} onChange={(v) => update('negotiable', v)} />
          <Checkbox label={t('includesMaintenance')} checked={values.includesMaintenance} onChange={(v) => update('includesMaintenance', v)} />
        </div>
      </div>

      <PaymentOptions selected={values.paymentOption} onSelect={selectPayment} />

      <div className="mt-6 flex items-center justify-between gap-4">
        <StepButton variant="outline" onClick={onPrevious}>
          <ArrowRight size={16} aria-hidden className="ltr:rotate-180" />
          {t('previous')}
        </StepButton>
        <StepButton type="submit" disabled={pending}>
          {t('publish')}
        </StepButton>
      </div>
    </form>
  );
}