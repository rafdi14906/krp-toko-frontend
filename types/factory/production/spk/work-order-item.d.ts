import { Item } from "@/types/master/item";
import { MaterialUsage } from "./material-usage";
import { ItemBatch } from "@/types/transaction/item-batch";

export interface WorkOrderItem {
  id: number;
  work_order_id: number;
  item_id: number;
  target: number;
  created_at: string;
  updated_at: string;
  item: Item;
  material_usages: MaterialUsage[];
  item_batch: ItemBatch;
}