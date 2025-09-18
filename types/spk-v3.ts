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