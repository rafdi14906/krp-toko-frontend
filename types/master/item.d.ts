export interface Item {
  id: number;
  sku: string;
  name: string;
  alias: string;
  unit: string;
  type: string;
  safety_stock: number;
  current_stock: number;
  description: string;
  created_by: string;
  updated_by: string;
  created_at: string;
  updated_at: string;
}

export interface StoreItemReq {
  sku: string;
  name: string;
  alias: string;
  unit: string;
  type: string;
  safety_stock: number;
  description: string;
}