import type { PAYMENT_OPTIONS } from '../utils/priceStep';

export type PaymentOption = (typeof PAYMENT_OPTIONS)[number];

export interface PriceStepValues {
  price: string;
  negotiable: boolean;
  includesMaintenance: boolean;
  paymentOption: PaymentOption | null;
}