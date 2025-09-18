import { Item } from "../master/item";
import { ReceiveOrderItem } from "./receive-item";

export interface OrderItem {
  id: number;
  purchase_order_id: number;
  item_id: number;
  quantity: number;
  price: number;
  discount: number;
  cost_per_unit: number;
  total: number;
  item:  Item;
  receive_order_items: ReceiveOrderItem[];
}

export interface OrderItemForm {
  item_id: number;
  sku: string;
  quantity: number;
  unit: string;
}