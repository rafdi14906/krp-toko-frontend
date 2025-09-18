import { ItemBatch } from "@/types/transaction/item-batch";

export interface MaterialUsage {
  id: number;
  work_order_item_id: number;
  item_batch_id: number;
  quantity: number;
  created_by: string;
  updated_by: string;
  created_at: string;
  updated_at: string;
  item_batch: ItemBatch;
}