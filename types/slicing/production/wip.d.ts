type ProductionItem = {
  id: number;
  name: string;
  target: number;
  unit: string;
  type: string;
  rawMaterial?: string;
};

type ProductionItemData = {
  actualOutput: number;
  goodOutput: number;
  notes: string;
};

type MaterialUsage = {
  id: number;
  name: string;
  stock: number;
  used: number;
  remaining: number;
  unit: string;
};

type Defect = {
  id: number;
  type: string;
  quantity: number;
  notes: string;
};