import { PaymentDetailForm } from "./payment-detail";

export interface PaymentForm {
  payment_date: string;
  chart_of_account_id: number;
  notes: string|null;
  payments: PaymentDetailForm[];
}