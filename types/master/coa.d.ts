export interface ChartOfAccount {
  id: number;
  code: string;
  name: string;
  type: string;
  is_purchase_payment_account: boolean;
  parent_id: number|null;
  children: ChartOfAccount[];
}

export type AccountType = 'asset' | 'liability' | 'equity' | 'revenue' | 'expense';

export interface AccountTable {
  id: number;
  code: string;
  name: string;
  type: AccountType;
  category?: string;
  is_active: boolean;
  balance?: number;
}

export interface AccountDetail extends AccountTable {
  description?: string;
  created_at?: string;
  updated_at?: string;
}

export interface AccountFormData {
  code: string;
  name: string;
  type: AccountType;
  category?: string;
  description?: string;
  is_active: boolean;
}