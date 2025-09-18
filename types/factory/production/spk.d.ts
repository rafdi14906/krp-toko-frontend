export type SPKStatus = 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';

export interface SPK {
  id: string;
  spkNumber: string;
  product: string;
  quantity: number;
  assignedOperator: string;
  createdAt: Date;
  deadline: Date;
  status: SPKStatus;
  progress: number;
  materials: {
    id: string;
    name: string;
    required: number;
    used?: number;
  }[];
  output?: {
    good: number;
    defects: {
      id: string;
      name: string;
      quantity: number;
      disposition: 'REUSE' | 'WASTE';
    }[];
  };
}

export interface SPKCardList {
  page: number;
  length: number;
}

export interface SPKCardItems {
  target: number;
}

export interface SPKCardType {
  id: number;
  order_number: string;
  order_date: string;
  supervisor_id: number;
  operator_id: number;
  priority: string;
  status: SPKStatus;
  notes: string|null;
  item_name: string,
  target: number,
  operator_name: string;
  supervisor_name: string;
}