import { SPK } from "@/types/factory/production/spk";

export const dummySpkList: SPK[] = [
  {
    id: "SPK-001",
    spkNumber: "SPK-2023-001",
    product: "Solasi Transparan 3M",
    quantity: 5000,
    assignedOperator: "Operator A",
    createdAt: new Date("2023-10-15"),
    deadline: new Date("2023-10-30"),
    status: "PENDING",
    progress: 0,
    materials: [
      { id: "MAT-001", name: "Bahan Baku A", required: 100 },
      { id: "MAT-002", name: "Bahan Baku B", required: 50 },
    ],
  },
  {
    id: "SPK-002",
    spkNumber: "SPK-2023-002",
    product: "Solasi Transparan 3M",
    quantity: 5000,
    assignedOperator: "Operator B",
    createdAt: new Date("2023-10-15"),
    deadline: new Date("2023-10-30"),
    status: "PENDING",
    progress: 0,
    materials: [
      { id: "MAT-001", name: "Bahan Baku A", required: 100 },
      { id: "MAT-002", name: "Bahan Baku B", required: 50 },
    ],
  },
  {
    id: "SPK-003",
    spkNumber: "SPK-2023-003",
    product: "Solasi Transparan 3M",
    quantity: 5000,
    assignedOperator: "Operator A",
    createdAt: new Date("2023-10-15"),
    deadline: new Date("2023-10-30"),
    status: "PENDING",
    progress: 0,
    materials: [
      { id: "MAT-001", name: "Bahan Baku A", required: 100 },
      { id: "MAT-002", name: "Bahan Baku B", required: 50 },
    ],
  },
  {
    id: "SPK-004",
    spkNumber: "SPK-2023-004",
    product: "Solasi Transparan 3M",
    quantity: 5000,
    assignedOperator: "Operator B",
    createdAt: new Date("2023-10-15"),
    deadline: new Date("2023-10-30"),
    status: "PENDING",
    progress: 0,
    materials: [
      { id: "MAT-001", name: "Bahan Baku A", required: 100 },
      { id: "MAT-002", name: "Bahan Baku B", required: 50 },
    ],
  },
  // Data dummy lainnya...
];

export const notifications = [
  { id: 1, message: "SPK-2023-001 telah dibuat", read: false, date: new Date() },
  // Notifikasi lainnya...
];

export const dummyOperators = [
  { id: 'op1', name: 'Operator A' },
  { id: 'op2', name: 'Operator B' },
  { id: 'op3', name: 'Operator C' },
];