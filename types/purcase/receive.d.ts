import { Order } from "./order";
import { ReceiveItemForm, ReceiveOrderItem } from "./receive-item";

export interface ReceiveOrder {
  id: number;
  order_number: string;
  order_date: string;
  purchase_order_id: number;
  notes: string;
  receive_order_items: ReceiveOrderItem[];
  purchase_order: Order;
}

export interface ReceiveForm {
  purchase_order_id: number;
  purchase_order_number: string;
  order_date: string;
  supplier_name: string;
  notes: string;
  receive_order_items: ReceiveItemForm[];
}