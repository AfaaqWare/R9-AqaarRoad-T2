import type { PriceStepValues } from '../types/priceStep.types';

export const PAYMENT_OPTIONS = ['bank', 'installment', 'cash'] as const;

export const DEFAULT_PRICE_VALUES: PriceStepValues = {
  price: '',
  negotiable: false,
  includesMaintenance: false,
  paymentOption: null,
};