// data/spk.ts
import { SPK } from '@/types/spk';

export const dummySPKList: SPK[] = [
  {
    id: '001',
    productName: 'Tape Singkong Premium',
    quantity: 100,
    unit: 'pcs',
    priority: 'high',
    status: 'PENDING',
    dueDate: '2023-12-15',
    assignedTo: 'Operator A',
    createdAt: '2023-12-01T08:00:00',
    notes: 'Gunakan singkong segar dari supplier baru',
    history: [
      {
        action: 'SPK Created',
        user: 'Supervisor X',
        timestamp: '2023-12-01T08:00:00'
      }
    ]
  },
  {
    id: '002',
    productName: 'Tape Ketan Hitam',
    quantity: 50,
    unit: 'kg',
    priority: 'normal',
    status: 'IN_PROGRESS',
    dueDate: '2023-12-20',
    assignedTo: 'Operator B',
    createdAt: '2023-12-05T10:30:00',
    history: [
      {
        action: 'SPK Created',
        user: 'Supervisor Y',
        timestamp: '2023-12-05T10:30:00'
      },
      {
        action: 'SPK Taken',
        user: 'Operator B',
        timestamp: '2023-12-06T09:15:00'
      }
    ]
  },
  {
    id: '003',
    productName: 'Tape Singkong Reguler',
    quantity: 200,
    unit: 'pcs',
    priority: 'urgent',
    status: 'COMPLETED',
    dueDate: '2023-11-30',
    assignedTo: 'Operator C',
    createdAt: '2023-11-25T14:20:00',
    history: [
      {
        action: 'SPK Created',
        user: 'Supervisor X',
        timestamp: '2023-11-25T14:20:00'
      },
      {
        action: 'SPK Taken',
        user: 'Operator C',
        timestamp: '2023-11-26T08:45:00'
      },
      {
        action: 'SPK Completed',
        user: 'Operator C',
        timestamp: '2023-11-29T16:30:00'
      }
    ]
  }
];

export const getDummySPKList = (): SPK[] => dummySPKList;
export const getDummySPKDetail = (id: string): SPK | undefined => 
  dummySPKList.find(spk => spk.id === id);