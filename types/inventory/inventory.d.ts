export interface TableHistoryInventory {
  trxDate: string;
  roNumber: string;
  itemName: string;
  sku: string;
  transactionType: 'IN' | 'OUT';
  quantity: number;
  unit: string;
  note: string;
}

export interface ResponseTableHistoryInventory {
  transaction_date: string;
  type: 'IN' | 'OUT';
  quantity: number;
  receive_order_item: {
    receive_order: {
        order_number: string;
    };
  };
  item_batch: {
    item: {
      name: string;
      sku: string;
      unit: string;
    };
  };
}