import { WorkOrderItem } from "../factory/production/spk/work-order-item";
import { Item } from "../master/item";

export interface ItemBatch {
  id: number;
  item_id: number;
  batch_number: string;
  batch_date: string;
  quantity: number;
  cost_per_unit: number;
  source_type: WorkOrderItem; // ||
  source_id: number;
  created_by: string;
  updated_by: string;
  created_at: string;
  updated_at: string;
  item: Item;
}