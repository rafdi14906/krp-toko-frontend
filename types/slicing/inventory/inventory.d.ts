// types/inventory.d.ts
export type InventoryItem = {
  id: string;
  name: string;
  sku: string;
  category: 'RAW_MATERIAL' | 'SEMI_FINISHED' | 'FINISHED_GOOD' | 'DEFECT';
  unit: string;
  currentStock: number;
  minStock: number;
  lastUpdated: Date;
};

export type InventoryTransaction = {
  id: string;
  itemId: string;
  itemName: string;
  transactionType: 'STOCK_IN' | 'STOCK_OUT' | 'ADJUSTMENT' | 'PRODUCTION_IN' | 'PRODUCTION_OUT' | 'DEFECT_RECORD';
  quantity: number;
  transactionDate: Date;
  referenceNumber?: string;
  notes?: string;
};