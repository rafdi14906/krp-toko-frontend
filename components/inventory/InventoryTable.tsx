'use client';

import { Item } from "@/types/master/item";
import Button from "../ui/Button";


export default function InventoryTable({
  items,
  onSelectItem
}: {
  items: Item[];
  onSelectItem: (item: Item) => void;
}) {
  const getStockColor = (currentStock: number, safetyStock: number) => {
    if (currentStock <= safetyStock) {
      return 'bg-[var(--danger)] hover:bg-[var(--danger-hover)]';
    } else if (currentStock <= ((safetyStock * 0.2) + safetyStock)) {
      return 'bg-[var(--warning)] hover:bg-[var(--warning-hover)]';
    } else {
      return 'bg-[var(--success)] hover:bg-[var(--success-hover)]';
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-gray-700 rounded-lg">
        <thead>
          <tr className="bg-gray-800 text-gray-300">
            <th className="py-3 px-4 text-left">Item</th>
            <th className="py-3 px-4 text-right">Stok Saat Ini</th>
            <th className="py-3 px-4 text-right">Stok Minimum</th>
            <th className="py-3 px-4 text-right">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id} className="border-t border-gray-600 hover:bg-gray-750">
              <td className="py-3 px-4">
                <div className="font-medium">{item.name}</div>
                <div className="text-sm text-gray-400">{item.sku}</div>
              </td>
              <td className="py-3 px-4 text-right">
                <span className={`px-2 py-1 rounded ${getStockColor(item.current_stock, item.safety_stock)}`}>
                  {item.current_stock} {item.unit}
                </span>
              </td>
              <td className="py-3 px-4 text-right">
                {item.safety_stock} {item.unit}
              </td>
              <td className="py-3 px-4 text-right">
                <Button
                  onClick={() => onSelectItem(item)}
                  className="bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white px-4 py-2 rounded-lg"
                >
                  Sesuaikan
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}