export type ProductionItem = {
  id: number;
  name: string;
  target: number;
  unit: string;
  type: string;
  rawMaterial?: string;
};

export type ProductionItemData = {
  actualOutput: number;
  goodOutput: number;
  notes: string;
};

export type MaterialUsage = {
  id: number;
  name: string;
  stock: number;
  used: number;
  remaining: number;
  unit: string;
};

export type Defect = {
  id: number;
  type: string;
  quantity: number;
  notes: string;
};