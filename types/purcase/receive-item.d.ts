import { OrderItem } from "./order-item";

export interface ReceiveOrderItem {
  id: number;
  receive_order_id: number;
  purchase_order_item_id: number;
  quantity: number;
  purchase_order_item: OrderItem;
}

// export interface ReceiveItemForm {
//   purchase_order_item_id: number;
//   quantity: number;
//   purchase_order_item: OrderItem;
// }

export interface ReceiveItemForm {
  purchase_order_item_id: number;
  quantity: number;
  item_name: string;
  item_unit: string;
  sku: string;
  purchase_order_quantity: number;
  purchase_order_received: number;
}