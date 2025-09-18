import { User } from "@/types/master/user";
import { WorkOrderItem } from "./work-order-item";

export type WorkOrderStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled';
export type WorkOrderPriority = 'low' | 'medium' | 'high';
export interface WorkOrder {
  id: number;
  order_number: string;
  order_date: string;
  supervisor_id: number;
  operator_id: number;
  priority: WorkOrderPriority;
  status: WorkOrderStatus;
  notes: string;
  created_by: string;
  updated_by: string;
  created_at: string;
  updated_at: string;
  order_items: WorkOrderItem[];
  operator: User;
  supervisor: User;
}
export interface WorkOrderFormProps {
  order_number: string;
  order_date: string;
  supervisor_id: number;
  operator_id: number;
  priority: WorkOrderPriority;
  status: WorkOrderStatus;
  notes: string;
}