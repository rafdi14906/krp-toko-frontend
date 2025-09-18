import { Contact } from "../master/contact";
import { Supplier } from "../master/supplier";
import { OrderItem, OrderItemForm } from "./order-item";

export interface ApiShowOrderResponse {
  order_number: string;
  order_date: string;
  due_date: string;
  supplier_id: number;
  notes: string;
  purchase_order_items: {
    id: number;
    item_id: number;
    quantity: number;
    item: {
      sku: string;
      unit: string;
    }
  }[];
}

export interface Order {
  id: number;
  order_number: string;
  order_date: string;
  supplier_id: number;
  status: string;
  total: string;
  ppn_percentage: string;
  ppn_value: string;
  discount: string;
  global_discount: string;
  grand_total: string;
  paid: string;
  outstanding: string;
  notes: string | null;
  created_by: number | null;
  updated_by: number | null;
  created_at: string;
  updated_at: string;
  contact: Contact;
  purchase_order_items: OrderItem[]
}

export type OrderProgressStatus = 'draft' | 'partially_received' | 'received' | 'closed'

export interface OrderStore {
  order_date: string;
  due_date: string;
  supplier_id: number;
  notes: string;
  purchase_order_items: OrderItemForm[];
}

export interface OrderIndexResponse {
  status: string;
  data: Order[];
  meta: {
    total: number;
    from: number;
    to: number;
    current_page: number;
    last_page: number;
    per_page: number;
  };
}

export interface TableOrder {
  key: number;
  id: string;
  vendor: string;
  date: string;
  dueDate: string;
  amount: number;
  status: OrderProgressStatus;
}

export interface APIOrder {
  id: number;
  order_number: string;
  supplier_id: number;
  order_date: string;
  grand_total: string;
  status: string;
  contact: Contact;
}

export interface TableOrderInvoice {
  order_number: string;
  order_date: string;
  due_date: string;
  amount: number;
  outstanding: number;
  selected: boolean;
  payment_amount: number;
}

export interface APIOrderInvoice {
  id: number;
  order_number: string;
  supplier_id: number;
  order_date: string;
  total: number;
  ppn_value: number;
  grand_total: number;
  outstanding: number;
  paid: number;
  status: string;
  supplier: Supplier;
}