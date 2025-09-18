export type SPKStatus = 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';

export interface SPK {
  id: string;
  productName: string;
  quantity: number;
  unit: string;
  priority: 'low' | 'normal' | 'high' | 'urgent';
  status: SPKStatus;
  dueDate: string;
  assignedTo?: string;
  createdAt: string;
  notes?: string;
  history: {
    action: string;
    user: string;
    timestamp: string;
  }[];
}

export interface SPKProgressFormData {
  actualOutput: number;
  defects: number;
  defectReason?: string;
  materialsUsed: {
    materialId: string;
    quantityUsed: number;
  }[];
  notes?: string;
}